import React from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Award,
  Users,
  BookOpen,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  BRANCHES,
  STUDENT_TESTIMONIALS,
  buildWhatsAppUrl,
} from '../data/academyData';
import { EnquiryFormCard } from './EnquiryFormCard';

export const AboutContactView: React.FC = () => {
  const directWhatsappUrl = buildWhatsAppUrl({
    actionType: 'General Contact',
  });

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Hero Header */}
      <section className="bg-[#031B33] text-white border-b border-white/10 py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="text-xs sm:text-sm font-semibold text-[#3898FF]">
                {ACADEMY_CONFIG.name} · {ACADEMY_CONFIG.established} · {ACADEMY_CONFIG.motto}
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
                About Blue Fox Academy & Contact Us
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Trainers from leading IT companies providing practical training with real-time projects and supervised internships. Connect with our Head Office in Itahari or our Branch Office in Dharan.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-[#062747] border border-white/15 rounded-2xl p-6 flex items-center gap-4">
                <img
                  src={ACADEMY_CONFIG.logoUrl}
                  alt="Blue Fox Academy Logo"
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-full object-contain bg-[#021122] ring-2 ring-[#0077FF]"
                />
                <div>
                  <div className="font-display text-lg font-bold text-white">
                    {ACADEMY_CONFIG.name}
                  </div>
                  <div className="text-xs text-[#3898FF] font-semibold mt-0.5">
                    {ACADEMY_CONFIG.motto}
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    Itahari Head Office & Dharan Branch
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information & +977 Enquiry Form */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Branches, WhatsApp Hotline, Socials, Mission */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <div>
                <div className="text-xs font-semibold text-[#0077FF] mb-1">
                  Direct Admissions & Enquiry Channels
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Head Office Itahari & Dharan Branch Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {BRANCHES.map((branch) => (
                  <div
                    key={branch.id}
                    className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
                  >
                    <div className="text-xs font-semibold text-[#0077FF]">
                      {branch.type}
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {branch.title}
                    </h3>
                    <div className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#0077FF] shrink-0 mt-0.5" />
                      <span>
                        <strong>Address:</strong> {branch.address}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm text-slate-900 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#0077FF] shrink-0" />
                      <span>
                        <strong>Our Phone Number:</strong>{' '}
                        <a
                          href={`tel:${branch.phoneDial}`}
                          className="font-mono-tabular font-bold text-[#0077FF] hover:underline"
                        >
                          {branch.phoneDisplay}
                        </a>
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#0077FF] pt-1">
                      <strong>Class Time:</strong> {branch.hours}
                    </div>
                  </div>
                ))}
              </div>

              {/* Official WhatsApp & Social Channels */}
              <div className="p-5 rounded-xl bg-[#031B33] text-white space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-[#3898FF] font-semibold">
                      Official Course Enquiry & Enrollment WhatsApp
                    </div>
                    <div className="font-mono-tabular text-lg font-bold text-white mt-0.5">
                      WhatsApp: {ACADEMY_CONFIG.whatsappEnquiryDisplay}
                    </div>
                  </div>
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0077FF] hover:bg-[#0062D6] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp Now</span>
                  </a>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-slate-300">Follow us:</span>
                    <a
                      href={ACADEMY_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow Blue Fox Academy on Facebook"
                      title="Facebook"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#1877F2] inline-flex items-center justify-center text-white transition-colors"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                      </svg>
                    </a>

                    <a
                      href={ACADEMY_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow Blue Fox Academy on Instagram"
                      title="Instagram"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E4405F] inline-flex items-center justify-center text-white transition-colors"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </a>
                  </div>
                  <div className="text-xs text-slate-300">
                    Class Time: <strong className="text-white">9:30 AM – 5:00 PM (Sun – Fri)</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Why Blue Fox Academy */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Our Training & Internship Philosophy
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Founded in 2023 under the motto <strong>“Today’s Learners, Tomorrow’s Leaders”</strong>, Blue Fox Academy bridges the gap between academic computer science syllabi and real software industry expectations in Nepal. We focus strictly on 100% practical lab training and supervised real-time internships.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                  <BookOpen className="w-5 h-5 text-[#0077FF]" />
                  <div className="font-display text-sm font-bold text-slate-900">
                    Real-Time Projects
                  </div>
                  <p className="text-xs text-slate-600">
                    Every module culminates in a working application, security audit, or live digital campaign.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                  <Users className="w-5 h-5 text-[#0077FF]" />
                  <div className="font-display text-sm font-bold text-slate-900">
                    Industry Mentors
                  </div>
                  <p className="text-xs text-slate-600">
                    Learn directly from senior engineers, data scientists, and product designers in small batches.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                  <Award className="w-5 h-5 text-[#0077FF]" />
                  <div className="font-display text-sm font-bold text-slate-900">
                    Guaranteed Internship
                  </div>
                  <p className="text-xs text-slate-600">
                    Earn both your Course Completion Certificate and a Supervised Internship Experience Letter.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: +977 Enquiry Form */}
          <div className="lg:col-span-5">
            <EnquiryFormCard
              defaultActionType="Course Enquiry"
              title="Send an Enquiry (+977 Nepal)"
              subtitle="Fill out your details below to connect immediately with Blue Fox Academy on WhatsApp (+977 9802755605)."
            />
          </div>
        </div>
      </section>

      {/* Verified Student Testimonials */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="mb-8">
          <div className="text-xs font-semibold text-[#0077FF] mb-1">
            Verified Student & Intern Reviews
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            What Learners at Itahari & Dharan Say About Blue Fox Academy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STUDENT_TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-[#0077FF]">{t.campus}</span>
                  <span className="font-mono-tabular font-semibold text-amber-600">
                    ★ {t.rating} / 5.0
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  “{t.quote}”
                </p>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
                  <span className="font-semibold text-slate-900">Internship Outcome: </span>
                  {t.outcome}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <div className="font-display text-sm font-bold text-slate-900">{t.name}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
