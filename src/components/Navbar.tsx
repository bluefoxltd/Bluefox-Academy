import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  ChevronRight,
  MapPin,
  MessageCircle,
  Award,
  Flame,
  Code2,
  BrainCircuit,
  ShieldCheck,
  Palette,
  TrendingUp,
  Calculator,
  Smartphone,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  BRANCHES,
  COURSES,
  Course,
  buildWhatsAppUrl,
} from '../data/academyData';

export type PageView =
  | 'home'
  | 'courses'
  | 'internships'
  | 'branches'
  | 'about'
  | 'course-detail';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  onSelectCourse: (course: Course) => void;
  onOpenEnquiryModal: (defaultCourse?: string) => void;
}

const MEGA_MENU_CATEGORIES = [
  {
    id: 'master',
    label: 'Master & Internship Programs',
    highlight: true,
    icon: Award,
    items: [
      { label: 'MERN Full Stack + Internship', courseId: 'mern-full-stack' },
      { label: 'AI & Data Science Master Track', courseId: 'data-science-ai-ml' },
      { label: 'Python & Django Full Stack', courseId: 'python-full-stack-django' },
      { label: 'Digital Marketing & SEO Master', courseId: 'digital-marketing-seo' },
      { label: 'Java & Spring Boot Full Stack', courseId: 'java-spring-boot-full-stack' },
      { label: 'AWS & DevOps Cloud Engineering', courseId: 'aws-cloud-devops' },
      { label: 'Cybersecurity & Ethical Hacking', courseId: 'ethical-hacking-cybersecurity' },
      { label: 'UI/UX Product Design (Figma)', courseId: 'ui-ux-graphic-design' },
    ],
  },
  {
    id: 'trending',
    label: 'Trending Courses',
    highlight: true,
    icon: Flame,
    items: [
      { label: 'Generative AI & Machine Learning', courseId: 'data-science-ai-ml' },
      { label: 'MERN Stack Development', courseId: 'mern-full-stack' },
      { label: 'Digital Marketing Mastery', courseId: 'digital-marketing-seo' },
      { label: 'Flutter Mobile App Development', courseId: 'flutter-mobile-app' },
      { label: 'Graphic Design & Video Editing', courseId: 'graphic-design-video-editing' },
      { label: 'UI/UX Design with Figma', courseId: 'ui-ux-graphic-design' },
      { label: 'Ethical Hacking & VAPT', courseId: 'ethical-hacking-cybersecurity' },
      { label: 'QA & Playwright/Selenium Testing', courseId: 'qa-software-testing' },
    ],
  },
  {
    id: 'software',
    label: 'Software & Web Development',
    highlight: false,
    icon: Code2,
    items: [
      { label: 'MERN Stack (MongoDB, Express, React, Node)', courseId: 'mern-full-stack' },
      { label: 'Python & Django Full Stack', courseId: 'python-full-stack-django' },
      { label: 'Java & Spring Boot Enterprise', courseId: 'java-spring-boot-full-stack' },
      { label: 'PHP & Laravel 11 Development', courseId: 'php-laravel-full-stack' },
      { label: 'Software Testing & QA Automation', courseId: 'qa-software-testing' },
    ],
  },
  {
    id: 'data-ai',
    label: 'Data Science & AI',
    highlight: false,
    icon: BrainCircuit,
    items: [
      { label: 'Data Science & Machine Learning with Python', courseId: 'data-science-ai-ml' },
      { label: 'Generative AI & LLM Applications', courseId: 'data-science-ai-ml' },
      { label: 'Data Analytics with Power BI & SQL', courseId: 'data-science-ai-ml' },
    ],
  },
  {
    id: 'cloud-cyber',
    label: 'Cloud & Cyber Security',
    highlight: false,
    icon: ShieldCheck,
    items: [
      { label: 'Cybersecurity & Ethical Hacking (VAPT)', courseId: 'ethical-hacking-cybersecurity' },
      { label: 'AWS Cloud & DevOps Engineering', courseId: 'aws-cloud-devops' },
      { label: 'Linux Administration & Docker/Kubernetes', courseId: 'aws-cloud-devops' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile App Development',
    highlight: false,
    icon: Smartphone,
    items: [
      { label: 'Flutter Cross-Platform (Android & iOS)', courseId: 'flutter-mobile-app' },
      { label: 'Dart & Firebase Mobile Architecture', courseId: 'flutter-mobile-app' },
    ],
  },
  {
    id: 'design',
    label: 'UI/UX & Creative Design',
    highlight: false,
    icon: Palette,
    items: [
      { label: 'UI/UX Design & Figma Prototyping', courseId: 'ui-ux-graphic-design' },
      { label: 'Graphic Design & Motion Video Editing', courseId: 'graphic-design-video-editing' },
    ],
  },
  {
    id: 'marketing',
    label: 'Digital Marketing',
    highlight: false,
    icon: TrendingUp,
    items: [
      { label: 'Digital Marketing, Technical SEO & Meta/Google Ads', courseId: 'digital-marketing-seo' },
    ],
  },
  {
    id: 'accounting',
    label: 'Accounting & Office IT',
    highlight: false,
    icon: Calculator,
    items: [
      { label: 'Tally Prime ERP, Advanced Excel & Office Package', courseId: 'accounting-tally-office-it' },
    ],
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onSelectCourse,
  onOpenEnquiryModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coursesMegaOpen, setCoursesMegaOpen] = useState(false);
  const [activeMegaCat, setActiveMegaCat] = useState<string>('master');
  const [contactMegaOpen, setContactMegaOpen] = useState(false);

  const coursesMenuRef = useRef<HTMLDivElement>(null);
  const contactMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (coursesMenuRef.current && !coursesMenuRef.current.contains(e.target as Node)) {
        setCoursesMegaOpen(false);
      }
      if (contactMenuRef.current && !contactMenuRef.current.contains(e.target as Node)) {
        setContactMegaOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (page: PageView) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setCoursesMegaOpen(false);
    setContactMegaOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCourseItemClick = (courseId: string) => {
    const found = COURSES.find((c) => c.id === courseId) || COURSES[0];
    setCoursesMegaOpen(false);
    setMobileMenuOpen(false);
    onSelectCourse(found);
  };

  const currentCategoryObj =
    MEGA_MENU_CATEGORIES.find((c) => c.id === activeMegaCat) || MEGA_MENU_CATEGORIES[0];

  const whatsappDirectUrl = buildWhatsAppUrl({
    actionType: 'Course Enquiry',
  });

  return (
    <header className="sticky top-0 z-40 shadow-md">
      {/* 1. FITA-Style Top Header Bar (.topHeader) */}
      <div className="bg-[#031B33] text-white text-xs border-b border-white/10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between py-2 gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="text-slate-300">For Enquiry (Itahari Head Office):</span>
              <Phone className="w-3.5 h-3.5 text-[#3898FF] animate-bounce" />
              <a
                href="tel:+9779802755605"
                className="font-mono-tabular font-bold text-white hover:text-[#3898FF] transition-colors"
              >
                +977 9802755605
              </a>
            </span>

            <span className="hidden sm:inline text-white/25">|</span>

            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="text-slate-300">Dharan Branch:</span>
              <Phone className="w-3.5 h-3.5 text-[#3898FF]" />
              <a
                href="tel:+9779802755606"
                className="font-mono-tabular font-bold text-white hover:text-[#3898FF] transition-colors"
              >
                +977 9802755606
              </a>
            </span>

            <span className="hidden lg:inline text-white/25">|</span>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 text-[#3898FF] hover:text-white font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Admissions: {ACADEMY_CONFIG.whatsappEnquiryDisplay}</span>
            </a>
            <span className="hidden xl:inline text-white/25">|</span>

            <span className="hidden xl:inline-flex items-center gap-1.5 text-slate-200 font-medium">
              <span>Class Time:</span>
              <strong className="text-white">9:30 AM – 5:00 PM (Sun – Fri)</strong>
            </span>
          </div>

          {/* FITA-Style Top Right Social Icons */}
          <div className="flex items-center gap-2.5 ml-auto">
            <a
              href={ACADEMY_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Blue Fox Academy Facebook"
              title="Facebook"
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#1877F2] inline-flex items-center justify-center text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a
              href={ACADEMY_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Blue Fox Academy Instagram"
              title="Instagram"
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#E4405F] inline-flex items-center justify-center text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* 2. FITA-Style Main White Navigation Bar (.menuSection) */}
      <nav className="bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex items-center justify-between h-18 gap-4">
          {/* Left: Blue Fox Academy Logo + FITA "Courses ▾" Mega Menu Button */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
            >
              <img
                src={ACADEMY_CONFIG.logoUrl}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src !== window.location.origin + ACADEMY_CONFIG.fallbackLogoUrl) {
                    target.src = ACADEMY_CONFIG.fallbackLogoUrl;
                  }
                }}
                alt="Blue Fox Academy"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-contain bg-[#031B33] p-0.5 shadow-xs shrink-0"
              />
              <div>
                <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#031B33] group-hover:text-[#0077FF] transition-colors block leading-none">
                  BLUE FOX ACADEMY
                </span>
                <span className="text-[11px] font-semibold text-[#0077FF] tracking-wide block mt-1">
                  IT TRAINING & INTERNSHIP
                </span>
              </div>
            </button>

            {/* FITA-Style "Courses ▾" Mega Menu Dropdown Trigger */}
            <div className="relative" ref={coursesMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setCoursesMegaOpen(!coursesMegaOpen);
                  setContactMegaOpen(false);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#0a64a5] hover:bg-[#0077FF] rounded-md transition-colors cursor-pointer shadow-xs whitespace-nowrap"
              >
                <span>Courses</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    coursesMegaOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Courses Mega Menu Popover */}
              {coursesMegaOpen && (
                <div className="absolute left-0 mt-2 w-[92vw] sm:w-[680px] lg:w-[820px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50 grid grid-cols-1 sm:grid-cols-12">
                  {/* Left Categories List */}
                  <div className="sm:col-span-5 bg-slate-50 border-r border-slate-200 py-2">
                    {MEGA_MENU_CATEGORIES.map((cat) => {
                      const Icon = cat.icon;
                      const isSelected = activeMegaCat === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onMouseEnter={() => setActiveMegaCat(cat.id)}
                          onClick={() => setActiveMegaCat(cat.id)}
                          className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#0a64a5] text-white'
                              : cat.highlight
                              ? 'text-[#0a64a5] hover:bg-blue-50'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <Icon className="w-4 h-4 shrink-0" />
                            <span className="truncate">{cat.label}</span>
                          </span>
                          <ChevronRight className="w-4 h-4 shrink-0 opacity-75" />
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Sub-menu Items */}
                  <div className="sm:col-span-7 p-5 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                        <span className="font-display text-sm font-bold text-[#031B33]">
                          {currentCategoryObj.label}
                        </span>
                        <span className="text-[11px] font-semibold text-[#0077FF]">
                          100% Practical + Internship
                        </span>
                      </div>
                      <ul className="grid grid-cols-1 gap-1.5">
                        {currentCategoryObj.items.map((item, idx) => (
                          <li key={idx}>
                            <button
                              type="button"
                              onClick={() => handleCourseItemClick(item.courseId)}
                              className="w-full text-left px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-[#0a64a5] transition-colors flex items-center justify-between group cursor-pointer"
                            >
                              <span>{item.label}</span>
                              <span className="text-xs text-[#0077FF] opacity-0 group-hover:opacity-100 transition-opacity">
                                View Syllabus →
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleNavClick('courses')}
                        className="text-xs font-bold text-[#0a64a5] hover:underline cursor-pointer"
                      >
                        View All {COURSES.length}+ Courses & Syllabi →
                      </button>
                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0077FF] text-white text-xs font-semibold hover:bg-[#0058CC]"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Desktop Navigation Links (Matches FITA navbar-right minus For Business, Placed Students, Resources) */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`hover:text-[#0a64a5] transition-colors cursor-pointer ${
                currentPage === 'home' ? 'text-[#0a64a5] font-bold' : ''
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('internships')}
              className={`hover:text-[#0a64a5] transition-colors cursor-pointer ${
                currentPage === 'internships' ? 'text-[#0a64a5] font-bold' : ''
              }`}
            >
              Internship Training
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('courses')}
              className={`hover:text-[#0a64a5] transition-colors cursor-pointer ${
                currentPage === 'courses' || currentPage === 'course-detail'
                  ? 'text-[#0a64a5] font-bold'
                  : ''
              }`}
            >
              All Courses
            </button>

            {/* FITA-Style "Contact Us ▾" Mega Menu (.contact-mega-fresh) */}
            <div className="relative" ref={contactMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setContactMegaOpen(!contactMegaOpen);
                  setCoursesMegaOpen(false);
                }}
                className={`inline-flex items-center gap-1 hover:text-[#0a64a5] transition-colors cursor-pointer ${
                  currentPage === 'branches' || currentPage === 'about'
                    ? 'text-[#0a64a5] font-bold'
                    : ''
                }`}
              >
                <span>Contact Us</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    contactMegaOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {contactMegaOpen && (
                <div className="absolute right-0 mt-3 w-[440px] bg-white rounded-xl shadow-2xl border border-slate-200 p-5 z-50 space-y-4">
                  <div className="border-b border-slate-100 pb-2.5 flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-[#031B33]">
                      Blue Fox Academy Campuses (Nepal)
                    </span>
                    <span className="text-xs font-mono-tabular font-semibold text-[#0a64a5]">
                      Country Code +977
                    </span>
                  </div>

                  <div className="space-y-3">
                    {BRANCHES.map((b) => (
                      <div
                        key={b.id}
                        className="p-3.5 rounded-lg bg-slate-50 hover:bg-blue-50/60 border border-slate-200 transition-colors space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-bold text-[#031B33]">
                            {b.title} ({b.type})
                          </span>
                          <a
                            href={`tel:${b.phoneDial}`}
                            className="font-mono-tabular text-xs font-bold text-[#0a64a5] hover:underline"
                          >
                            {b.phoneDisplay}
                          </a>
                        </div>
                        <p className="text-xs text-slate-600 flex items-start gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#0077FF] shrink-0 mt-0.5" />
                          <span>{b.address}</span>
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleNavClick('branches')}
                      className="px-3 py-2.5 text-xs font-bold text-[#0a64a5] bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-center cursor-pointer"
                    >
                      View All Branches
                    </button>
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-bold text-white bg-[#0a64a5] hover:bg-[#0077FF] rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{ACADEMY_CONFIG.whatsappEnquiryDisplay}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenEnquiryModal()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-[#031B33] hover:bg-[#0077FF] rounded-md transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Enquire Now</span>
            </button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Main Navigation"
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className="px-3 py-2.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 text-left"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('courses')}
                className="px-3 py-2.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 text-left"
              >
                All Courses
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('internships')}
                className="px-3 py-2.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 text-left"
              >
                Internship Programs
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('branches')}
                className="px-3 py-2.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 text-left"
              >
                Itahari & Dharan Branches
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="font-bold text-[#031B33]">Our Campuses (+977 Nepal) · Sun – Fri (9:30 AM – 5:00 PM)</div>
              <div>
                <strong>Head Office Itahari:</strong> +977 9802755605 · Itahari-6, Sky Plaza, 2nd Floor
              </div>
              <div>
                <strong>Dharan Branch:</strong> +977 9802755606 · Dharan 15 Sadan Road / Everest Line, Meru Complex
              </div>
            </div>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold text-white bg-[#0a64a5] rounded-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire & Enroll on WhatsApp ({ACADEMY_CONFIG.whatsappEnquiryDisplay})</span>
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};
