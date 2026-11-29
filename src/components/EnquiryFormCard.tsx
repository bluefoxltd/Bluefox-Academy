import React, { useState } from 'react';
import { MessageCircle, CheckCircle2, ArrowRight, Phone, MapPin } from 'lucide-react';
import {
  ACADEMY_CONFIG,
  COURSES,
  buildWhatsAppUrl,
  triggerWhatsAppRedirect,
} from '../data/academyData';

interface EnquiryFormCardProps {
  defaultCourse?: string;
  defaultActionType?: 'Course Enquiry' | 'Course Enrollment' | 'Internship Application' | 'Branch Visit';
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

export const EnquiryFormCard: React.FC<EnquiryFormCardProps> = ({
  defaultCourse = '',
  defaultActionType = 'Course Enquiry',
  title = 'Quick Course & Internship Enquiry',
  subtitle = 'Get batch timings, syllabus PDF, and fee details directly on WhatsApp (+977-9702755605).',
  compact = false,
}) => {
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(defaultCourse || COURSES[0].title);
  const [selectedBranch, setSelectedBranch] = useState('Head Office - Itahari (Sky Plaza, 2nd Floor)');
  const [selectedMode, setSelectedMode] = useState('Classroom Training + Internship');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = studentName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (!cleanName) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (digitsOnly.length < 9 || digitsOnly.length > 10) {
      setErrorMsg('Please enter a valid 10-digit Nepal phone number after +977.');
      return;
    }

    const whatsappUrl = buildWhatsAppUrl({
      actionType: defaultActionType,
      courseName: selectedCourse,
      studentName: cleanName,
      phone: `+977 ${digitsOnly}`,
      email: email.trim() || undefined,
      branch: selectedBranch,
      mode: selectedMode,
    });

    setSubmittedUrl(whatsappUrl);
    triggerWhatsAppRedirect(whatsappUrl);
  };

  return (
    <div className="bg-white text-slate-900 rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm">
      <div className="border-b border-slate-100 pb-4 mb-4">
        <div className="text-xs font-medium text-[#0077FF] mb-1">
          Direct Admissions Desk · Country Code {ACADEMY_CONFIG.countryCode}
        </div>
        <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          {subtitle}
        </p>
      </div>

      {submittedUrl ? (
        <div className="py-4 space-y-4">
          <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-semibold">
                  Redirecting to Blue Fox Academy WhatsApp ({ACADEMY_CONFIG.whatsappEnquiryDisplay})
                </p>
                <p className="text-xs text-emerald-800">
                  Your enquiry for <span className="font-semibold">{selectedCourse}</span> at{' '}
                  <span className="font-semibold">{selectedBranch}</span> is ready.
                </p>
              </div>
            </div>
          </div>

          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0077FF] hover:bg-[#0062D6] rounded-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Open WhatsApp Chat ({ACADEMY_CONFIG.whatsappEnquiryDisplay})</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setSubmittedUrl(null)}
            className="w-full text-center text-xs font-medium text-slate-500 hover:text-slate-800 py-1 cursor-pointer"
          >
            Submit another course enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          {errorMsg && (
            <div
              role="alert"
              className="px-3.5 py-2.5 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700"
            >
              {errorMsg}
            </div>
          )}

          <div>
            <label htmlFor="enquiry-name" className="block text-xs font-semibold text-slate-700 mb-1">
              Full Name *
            </label>
            <input
              id="enquiry-name"
              type="text"
              required
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Aarav Shrestha"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077FF] focus:bg-white text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-slate-700 mb-1">
              Mobile / WhatsApp Number (Nepal +977) *
            </label>
            <div className="flex items-stretch rounded-lg border border-slate-200 bg-slate-50 focus-within:ring-2 focus-within:ring-[#0077FF] focus-within:bg-white overflow-hidden">
              <span className="inline-flex items-center px-3 text-xs sm:text-sm font-mono-tabular font-semibold text-slate-700 bg-slate-100 border-r border-slate-200 select-none shrink-0">
                +977
              </span>
              <input
                id="enquiry-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98XXXXXXXX"
                maxLength={10}
                className="w-full px-3 py-2.5 text-sm font-mono-tabular bg-transparent focus:outline-none text-slate-900"
              />
            </div>
          </div>

          {!compact && (
            <div>
              <label htmlFor="enquiry-email" className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address (Optional)
              </label>
              <input
                id="enquiry-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077FF] focus:bg-white text-slate-900"
              />
            </div>
          )}

          <div>
            <label htmlFor="enquiry-course" className="block text-xs font-semibold text-slate-700 mb-1">
              Select Training & Internship Course *
            </label>
            <select
              id="enquiry-course"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077FF] focus:bg-white text-slate-900"
            >
              {COURSES.map((course) => (
                <option key={course.id} value={course.title}>
                  {course.shortTitle} ({course.trainingDuration} + {course.internshipDuration})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="enquiry-branch" className="block text-xs font-semibold text-slate-700 mb-1">
                Preferred Campus *
              </label>
              <select
                id="enquiry-branch"
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077FF] focus:bg-white text-slate-900"
              >
                <option value="Head Office - Itahari (Sky Plaza, 2nd Floor)">
                  Itahari Head Office (Sky Plaza)
                </option>
                <option value="Dharan Branch (Meru Complex, Sadan Road)">
                  Dharan Branch (Meru Complex)
                </option>
                <option value="Live Online Batch">
                  Live Online Training
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="enquiry-mode" className="block text-xs font-semibold text-slate-700 mb-1">
                Program Type *
              </label>
              <select
                id="enquiry-mode"
                value={selectedMode}
                onChange={(e) => setSelectedMode(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077FF] focus:bg-white text-slate-900"
              >
                <option value="Training + Supervised Internship">
                  Training + Internship
                </option>
                <option value="Fast-Track Practical Training">
                  Fast-Track Training
                </option>
                <option value="Direct Project Internship">
                  Project Internship Track
                </option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0077FF] hover:bg-[#0062D6] rounded-lg transition-colors cursor-pointer shadow-sm"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Enquire & Enroll via WhatsApp</span>
          </button>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-1.5 text-[11px] text-slate-500">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#0077FF]" />
                Itahari Head Office:
              </span>
              <span className="font-mono-tabular font-semibold text-slate-700">+977 9802755605</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#0077FF]" />
                Dharan Branch:
              </span>
              <span className="font-mono-tabular font-semibold text-slate-700">+977 9802755606</span>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
