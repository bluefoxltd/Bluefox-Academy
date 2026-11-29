import React from 'react';
import {
  Award,
  CheckCircle2,
  Code2,
  GitBranch,
  Layers,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  COURSES,
  Course,
  TRAINING_METHODOLOGY,
  buildWhatsAppUrl,
} from '../data/academyData';

interface InternshipsViewProps {
  onSelectCourse: (course: Course) => void;
}

export const InternshipsView: React.FC<InternshipsViewProps> = ({ onSelectCourse }) => {
  const applyInternshipUrl = buildWhatsAppUrl({
    actionType: 'Internship Application',
    message: 'I want to enroll in a Practical IT Training + Supervised Internship Program at Blue Fox Academy.',
  });

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Hero Banner */}
      <section className="bg-[#031B33] text-white border-b border-white/10 py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs sm:text-sm font-semibold text-[#3898FF]">
              Practical Skill Development · Supervised Real-Time Projects
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Practical IT Training & Supervised Industry Internship Programs
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              At Blue Fox Academy, every professional track combines intensive hands-on training with a structured 1 to 1.5-month supervised internship at our Itahari Head Office or Dharan Branch—so you graduate with real project experience and a verified Internship Certificate.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={applyInternshipUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0077FF] hover:bg-[#0062D6] rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Apply for Training + Internship on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Training to Internship Roadmap */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="mb-8">
          <div className="text-xs font-semibold text-[#0077FF] mb-1">
            How Our Dual Training + Internship Model Works
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            From Classroom Coding Lab to Real-World Project Sprint
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAINING_METHODOLOGY.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-mono-tabular font-bold text-[#0077FF] mb-2">
                  {item.step}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* All Available Internship Tracks */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-semibold text-[#0077FF] mb-1">
              Live Capstone Deliverables
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Explore Supervised Internship Projects by Domain
            </h2>
          </div>
          <div className="text-xs sm:text-sm text-slate-600">
            Available at <span className="font-semibold text-slate-900">Itahari Head Office</span> &{' '}
            <span className="font-semibold text-slate-900">Dharan Branch</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COURSES.map((course) => {
            const trackWhatsappUrl = buildWhatsAppUrl({
              actionType: 'Internship Application',
              courseName: course.title,
            });

            return (
              <div
                key={course.id}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#0077FF]">{course.category}</span>
                    <span>
                      {course.trainingDuration} + <strong className="text-slate-900">{course.internshipDuration}</strong>
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {course.shortTitle} — Internship Track
                  </h3>

                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="text-xs font-semibold text-slate-500 mb-1">
                      Live Internship Project Assignment:
                    </div>
                    <div className="text-sm font-bold text-slate-900">
                      {course.internshipProjectTitle}
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    {course.internshipDeliverables.map((deliv, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#0077FF] shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCourse(course);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#0077FF] cursor-pointer"
                  >
                    <span>View Complete Syllabus</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={trackWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#0077FF] hover:bg-[#0062D6] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Enroll via WhatsApp ({ACADEMY_CONFIG.whatsappEnquiryDisplay})</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
