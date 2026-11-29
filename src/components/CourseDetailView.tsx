import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Award,
  Star,
  Calendar,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  BRANCHES,
  Course,
  buildWhatsAppUrl,
} from '../data/academyData';
import { EnquiryFormCard } from './EnquiryFormCard';
import { CourseCard } from './CourseCard';

interface CourseDetailViewProps {
  course: Course;
  onBack: () => void;
  onSelectOtherCourse: (course: Course) => void;
  allCourses: Course[];
}

export const CourseDetailView: React.FC<CourseDetailViewProps> = ({
  course,
  onBack,
  onSelectOtherCourse,
  allCourses,
}) => {
  const [openModuleIdx, setOpenModuleIdx] = useState<number>(0);

  const relatedCourses = allCourses
    .filter((c) => c.id !== course.id && c.category === course.category)
    .slice(0, 3);

  const directEnrollUrl = buildWhatsAppUrl({
    actionType: 'Course Enrollment',
    courseName: course.title,
  });

  const syllabusPdfUrl = buildWhatsAppUrl({
    actionType: 'Syllabus Request',
    courseName: course.title,
    message: 'Please send me the complete module-by-module PDF syllabus and post-training internship guide.',
  });

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Top Course Hero Banner */}
      <section className="bg-[#031B33] text-white border-b border-white/10 pt-8 pb-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white mb-6 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Training &amp; Internship Courses</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#3898FF]">
                <span className="font-semibold">{course.category}</span>
                <span aria-hidden="true">·</span>
                <span>{course.trainingDuration}</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-400 font-semibold">
                  + {course.internshipDuration}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-amber-400 font-mono-tabular">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {course.rating} ({course.reviewsCount.toLocaleString()} Ratings)
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-white p-2 flex items-center justify-center shrink-0 shadow-md">
                  <img
                    src={course.logoImage}
                    alt={course.shortTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                  {course.title}
                </h1>
              </div>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {course.overview}
              </p>

              {/* Key Metric Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-white/10">
                <div>
                  <div className="text-xs text-slate-400">Training Duration</div>
                  <div className="text-sm sm:text-base font-bold text-white mt-0.5">
                    {course.trainingDuration}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">After Training</div>
                  <div className="text-sm sm:text-base font-bold text-emerald-400 mt-0.5">
                    {course.internshipDuration}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Live Projects</div>
                  <div className="font-mono-tabular text-sm sm:text-base font-bold text-white mt-0.5">
                    {course.liveProjectsCount} Real-Time Projects
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Campuses</div>
                  <div className="text-sm sm:text-base font-bold text-[#3898FF] mt-0.5">
                    Itahari &amp; Dharan
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={directEnrollUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#0077FF] hover:bg-[#0062D6] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enroll Now on WhatsApp ({ACADEMY_CONFIG.whatsappEnquiryDisplay})</span>
                </a>

                <a
                  href={syllabusPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-bold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors"
                >
                  <span>Download Syllabus on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right 5 Cols: Real FITA Course Banner Image + Campus Details */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-[#062747]">
                <img
                  src={course.bannerImage}
                  alt={course.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-56 sm:h-64 object-cover"
                />
                <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-[#031B33] border border-white/10">
                    <div className="font-bold text-white">Head Office — Itahari</div>
                    <div className="text-[#3898FF] font-mono-tabular font-bold">+977 9802755605</div>
                    <div className="text-slate-300 mt-0.5">Itahari-6, Sky Plaza, 2nd Floor</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#031B33] border border-white/10">
                    <div className="font-bold text-white">Branch — Dharan</div>
                    <div className="text-[#3898FF] font-mono-tabular font-bold">+977 9802755606</div>
                    <div className="text-slate-300 mt-0.5">Dharan 15 Sadan Rd, Meru Complex</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Form */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 space-y-10">
            {/* Tools Covered */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
                Tools, Frameworks &amp; Technologies Covered
              </h2>
              <p className="text-sm text-slate-600 mb-4">
                Hands-on practical training on the exact production toolchain used by top tech companies:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {course.toolsCovered.map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0a64a5] shrink-0" />
                    <span>{tool}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Module-by-Module Curriculum Accordion */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-100 mb-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Course Syllabus &amp; Post-Training Internship Curriculum
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    100% practical instructor-led training followed by a guaranteed internship after training completes.
                  </p>
                </div>
                <span className="font-mono-tabular text-xs font-bold text-[#0a64a5]">
                  {course.modules.length} Modules · {course.totalHours}
                </span>
              </div>

              <div className="space-y-3">
                {course.modules.map((mod, idx) => {
                  const isOpen = openModuleIdx === idx;
                  return (
                    <div
                      key={mod.moduleNumber}
                      className="rounded-xl border border-slate-200 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenModuleIdx(isOpen ? -1 : idx)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 bg-slate-50 hover:bg-slate-100/80 text-left transition-colors cursor-pointer"
                      >
                        <div>
                          <div className="text-xs font-mono-tabular font-bold text-[#0a64a5]">
                            {mod.moduleNumber} · {mod.hours}
                          </div>
                          <div className="font-display text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                            {mod.title}
                          </div>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-5 py-4 bg-white border-t border-slate-200 space-y-2.5">
                          {mod.topics.map((topic, tIdx) => (
                            <div
                              key={tIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#0a64a5] shrink-0 mt-0.5" />
                              <span>{topic}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Supervised Post-Training Internship Section */}
            <section className="bg-[#031B33] text-white rounded-xl p-6 sm:p-7 space-y-5 shadow-md">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-[#3898FF] mb-1">
                    Guaranteed Internship After Training Complete · {course.internshipDuration}
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                    Post-Training Internship Project: {course.internshipProjectTitle}
                  </h2>
                </div>
                <Award className="w-9 h-9 text-[#3898FF] shrink-0" />
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                At Blue Fox Academy, we provide both comprehensive practical training and a supervised internship immediately after your training completes. You work inside our internship bay at Itahari Head Office or Dharan Branch to build, test, and deploy a real-world commercial project under senior mentor guidance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {course.internshipDeliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-white/5 border border-white/10 text-xs sm:text-sm text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#3898FF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                <div className="text-xs text-slate-300">
                  Dual Certification: <strong className="text-white">Training Completion Certificate</strong> +{' '}
                  <strong className="text-white">Post-Training Internship Experience Certificate</strong>
                </div>
                <a
                  href={buildWhatsAppUrl({
                    actionType: 'Internship Application',
                    courseName: course.title,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-[#0077FF] hover:bg-[#0062D6] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Apply for Training + Internship</span>
                </a>
              </div>
            </section>

            {/* Upcoming Batches */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs">
              <div className="pb-4 border-b border-slate-100 mb-5">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Upcoming Batch Schedule (Itahari Head Office &amp; Dharan Branch)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Reserve your seat via WhatsApp ({ACADEMY_CONFIG.whatsappEnquiryDisplay}).
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold text-slate-500">
                      <th className="py-3 pr-4">Campus Branch</th>
                      <th className="py-3 px-4">Start Schedule</th>
                      <th className="py-3 px-4">Batch Timing</th>
                      <th className="py-3 px-4">Track</th>
                      <th className="py-3 pl-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                    {course.upcomingBatches.map((batch, idx) => {
                      const batchEnrollUrl = buildWhatsAppUrl({
                        actionType: 'Course Enrollment',
                        courseName: course.title,
                        branch: batch.branch,
                        mode: `${batch.mode} (${batch.timeSlot})`,
                      });
                      return (
                        <tr key={idx} className="hover:bg-slate-50/80">
                          <td className="py-3.5 pr-4 font-bold text-slate-900">
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-[#0a64a5] shrink-0" />
                              <span>{batch.branch}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">
                            <div className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-slate-400" />
                              <span>{batch.startDate} ({batch.days})</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono-tabular text-slate-800">
                            <div className="inline-flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-slate-400" />
                              <span>{batch.timeSlot}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">
                            {batch.mode}
                          </td>
                          <td className="py-3.5 pl-4 text-right">
                            <a
                              href={batchEnrollUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#0a64a5] hover:bg-[#0077FF] rounded-lg transition-colors"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>Book Seat</span>
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right 4 Columns: Sticky Enquiry Card */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <EnquiryFormCard
              defaultCourse={course.title}
              defaultActionType="Course Enrollment"
              title={`Enroll in ${course.shortTitle}`}
              subtitle="Submit your +977 number to receive fee details and reserve your seat on WhatsApp (+977 9802755605)."
            />

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 shadow-2xs">
              <div className="font-display text-sm font-bold text-slate-900">
                Direct Campus Contact (+977 Nepal)
              </div>
              {BRANCHES.map((b) => (
                <div key={b.id} className="pt-2 border-t border-slate-100 text-xs space-y-1">
                  <div className="font-bold text-slate-900">
                    {b.title} ({b.type})
                  </div>
                  <div className="text-slate-600">{b.address}</div>
                  <div className="flex items-center gap-3 pt-1">
                    <a
                      href={`tel:${b.phoneDial}`}
                      className="inline-flex items-center gap-1 font-mono-tabular font-bold text-[#0a64a5] hover:underline"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{b.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Courses */}
        {relatedCourses.length > 0 && (
          <div className="mt-14 pt-10 border-t border-slate-200">
            <h3 className="font-display text-xl font-bold text-slate-900 mb-6">
              More Courses in {course.category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedCourses.map((rc) => (
                <CourseCard
                  key={rc.id}
                  course={rc}
                  onSelectCourse={onSelectOtherCourse}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
