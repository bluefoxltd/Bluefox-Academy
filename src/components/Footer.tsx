import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import {
  ACADEMY_CONFIG,
  BRANCHES,
  COURSES,
  Course,
  buildWhatsAppUrl,
} from '../data/academyData';
import { PageView } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageView) => void;
  onSelectCourse: (course: Course) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectCourse }) => {
  const [selectedCityTab, setSelectedCityTab] = useState<'all' | 'Itahari' | 'Dharan'>('all');

  const handlePageLink = (page: PageView) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappContactUrl = buildWhatsAppUrl({
    actionType: 'Course Enquiry',
  });

  const visibleBranches = BRANCHES.filter(
    (b) => selectedCityTab === 'all' || b.city === selectedCityTab
  );

  return (
    <footer id="footer" className="footerwrap">
      {/* 1. FITA Middle Blue Footer: "Our Branches" (.middleFooter.bg_blue) */}
      <section className="bg-[#0a4b8c] text-white py-12 border-t border-white/10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-center text-white mb-6">
            Our Branches
          </h3>

          {/* Branch City Filter Tabs (.branch-tabsf) */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
            {(['all', 'Itahari', 'Dharan'] as const).map((tab) => {
              const isActive = selectedCityTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedCityTab(tab)}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0a4b8c] shadow-md'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {tab === 'all'
                    ? 'All Branches'
                    : tab === 'Itahari'
                    ? 'Itahari (Head Office)'
                    : 'Dharan (Branch)'}
                </button>
              );
            })}
          </div>

          {/* Branches Grid (.branches-gridf) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {visibleBranches.map((branch) => {
              const branchWhatsappUrl = buildWhatsAppUrl({
                actionType: 'Branch Visit',
                branch: `${branch.title} (${branch.address})`,
              });
              const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                branch.address + ' Blue Fox Academy'
              )}`;

              return (
                <div
                  key={branch.id}
                  className="bg-white text-slate-900 rounded-xl p-6 shadow-lg flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="font-display text-lg font-extrabold text-[#0a4b8c]">
                        {branch.title}
                      </div>
                      <span className="text-xs font-bold text-[#0077FF] uppercase tracking-wider">
                        {branch.type}
                      </span>
                    </div>
                    <div className="text-sm text-slate-700 leading-relaxed mb-2">
                      <strong>Address:</strong> {branch.address}
                    </div>
                    <div className="text-sm text-slate-800 font-mono-tabular font-bold mb-1">
                      Our Phone Number: {branch.phoneDisplay}
                    </div>
                    <div className="text-xs font-semibold text-[#0a64a5]">
                      Class Time: {branch.hours}
                    </div>
                  </div>

                  {/* FITA-style .branch-actionsf */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                    <a
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#0a4b8c]" />
                      <span>Get Directions</span>
                    </a>

                    <a
                      href={`tel:${branch.phoneDial}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0a64a5] hover:bg-[#0077FF] text-xs font-mono-tabular font-bold text-white transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Us ({branch.phoneDisplay})</span>
                    </a>

                    <a
                      href={branchWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#031B33] hover:bg-[#0077FF] text-xs font-bold text-white transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. FITA Bottom Dark Footer (.bottomFooter #1a1a1a) */}
      <section className="bg-[#1a1a1a] text-white pt-12 pb-8">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/20">
            {/* Col 1: Contact Us */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={ACADEMY_CONFIG.logoUrl}
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== window.location.origin + ACADEMY_CONFIG.fallbackLogoUrl) {
                      target.src = ACADEMY_CONFIG.fallbackLogoUrl;
                    }
                  }}
                  alt="Blue Fox Academy Logo"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-contain bg-[#031B33] p-0.5 ring-2 ring-[#0077FF]"
                />
                <div>
                  <h3 className="font-display text-lg font-bold text-white">Contact Us</h3>
                  <p className="text-xs text-[#3898FF]">{ACADEMY_CONFIG.motto}</p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-300">
                <div>
                  <div className="text-xs text-slate-400">For Course Enquiry & Enroll (WhatsApp)</div>
                  <a
                    href={whatsappContactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tabular font-bold text-[#3898FF] hover:text-white mt-0.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{ACADEMY_CONFIG.whatsappEnquiryDisplay}</span>
                  </a>
                </div>

                <div>
                  <div className="text-xs text-slate-400">
                    Head Office — Itahari (Itahari-6, Sky Plaza, 2nd Floor, Nepal)
                  </div>
                  <a
                    href="tel:+9779802755605"
                    className="inline-flex items-center gap-1.5 font-mono-tabular font-bold text-white hover:text-[#3898FF] mt-0.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#3898FF]" />
                    <span>+977 9802755605</span>
                  </a>
                </div>

                <div>
                  <div className="text-xs text-slate-400">
                    Dharan Branch (Dharan 15 Sadan Road / Everest Line, Meru Complex)
                  </div>
                  <a
                    href="tel:+9779802755606"
                    className="inline-flex items-center gap-1.5 font-mono-tabular font-bold text-white hover:text-[#3898FF] mt-0.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#3898FF]" />
                    <span>+977 9802755606</span>
                  </a>
                </div>

                <div className="pt-1 text-xs text-slate-300">
                  <span className="text-slate-400">Class Time:</span>{' '}
                  <strong className="text-white">9:30 AM – 5:00 PM (Sunday to Friday)</strong>
                </div>
              </div>
            </div>

            {/* Col 2: Top Training Courses */}
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-4">
                Top Training Courses
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {COURSES.slice(0, 6).map((course) => (
                  <li key={course.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCourse(course);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="hover:text-[#3898FF] transition-colors text-left cursor-pointer"
                    >
                      {course.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Testimonials & Internships (No Placed Students link) */}
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-4">
                Training & Internships
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => handlePageLink('internships')}
                    className="hover:text-[#3898FF] transition-colors cursor-pointer"
                  >
                    Supervised Internship Tracks
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handlePageLink('courses')}
                    className="hover:text-[#3898FF] transition-colors cursor-pointer"
                  >
                    All Practical IT Courses
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handlePageLink('about')}
                    className="hover:text-[#3898FF] transition-colors cursor-pointer"
                  >
                    Blue Fox Academy Reviews
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handlePageLink('about')}
                    className="hover:text-[#3898FF] transition-colors cursor-pointer"
                  >
                    Student Testimonials
                  </button>
                </li>
                <li>
                  <a
                    href={whatsappContactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#3898FF] transition-colors"
                  >
                    Book Free Demo Session
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Campuses & Direct Links */}
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-4">
                Our Campuses
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => handlePageLink('branches')}
                    className="hover:text-[#3898FF] transition-colors cursor-pointer"
                  >
                    Itahari Head Office (Sky Plaza, 2nd Floor)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handlePageLink('branches')}
                    className="hover:text-[#3898FF] transition-colors cursor-pointer"
                  >
                    Dharan Branch (Meru Complex, Sadan Road)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handlePageLink('about')}
                    className="hover:text-[#3898FF] transition-colors cursor-pointer"
                  >
                    About Blue Fox Academy
                  </button>
                </li>
                <li>
                  <a
                    href={whatsappContactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3898FF] hover:text-white font-semibold transition-colors"
                  >
                    WhatsApp Admissions ({ACADEMY_CONFIG.whatsappEnquiryDisplay})
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* FITA Follow Us Social Bar (.ft-socialIcons) - Logo Icon Links Only */}
          <div className="py-6 border-b border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <h3 className="font-display text-base font-bold text-white">Follow us</h3>
              <div className="flex items-center gap-3">
                <a
                  href={ACADEMY_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Blue Fox Academy on Facebook"
                  title="Facebook"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#1877F2] text-white transition-all inline-flex items-center justify-center shadow-xs hover:scale-105"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a
                  href={ACADEMY_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Blue Fox Academy on Instagram"
                  title="Instagram"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#E4405F] text-white transition-all inline-flex items-center justify-center shadow-xs hover:scale-105"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href={whatsappContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Blue Fox Academy on WhatsApp"
                  title="WhatsApp"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#25D366] text-white transition-all inline-flex items-center justify-center shadow-xs hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="text-xs text-slate-400">
              Class Time: <strong className="text-white">9:30 AM – 5:00 PM (Sunday to Friday)</strong> · Country Code: <strong className="text-white">+977</strong>
            </div>
          </div>

          {/* FITA Trending Courses Keyword Links (.ft-keyword) */}
          <div className="pt-6 space-y-2">
            <h4 className="font-display text-sm font-bold text-white">
              Trending Courses in Itahari & Dharan
            </h4>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-slate-400">
              {COURSES.map((course, index) => (
                <React.Fragment key={course.id}>
                  {index > 0 && <span className="text-slate-600">|</span>}
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCourse(course);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {course.shortTitle} Course in Itahari & Dharan
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/10 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} {ACADEMY_CONFIG.name}. All Rights Reserved. Head Office: Itahari-6, Sky Plaza, 2nd Floor (+977 9802755605) | Branch: Dharan 15 Sadan Road / Everest Line, Meru Complex (+977 9802755606).
          </div>
        </div>
      </section>
    </footer>
  );
};
