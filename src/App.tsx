/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import {
  Search,
  Phone,
  MessageCircle,
  ArrowRight,
  ChevronRight,
  Clock,
  Video,
  Users,
  Trophy,
  FileText,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  COURSES,
  COURSE_CATEGORIES,
  Course,
  STUDENT_TESTIMONIALS,
  TRENDING_COURSE_LOGOS,
  buildWhatsAppUrl,
} from './data/academyData';
import { Navbar, PageView } from './components/Navbar';
import { EnquiryFormCard } from './components/EnquiryFormCard';
import { CourseCard } from './components/CourseCard';
import { CourseDetailView } from './components/CourseDetailView';
import { BranchesView } from './components/BranchesView';
import { InternshipsView } from './components/InternshipsView';
import { AboutContactView } from './components/AboutContactView';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';

const FITA_SIX_FEATURES = [
  {
    title: 'Expert Trainers',
    desc: 'Learn from professionals with real-time industry experience.',
    image: '/assets/fita/Real-Time-Experts-as-Trainers.webp',
  },
  {
    title: 'Real-Time Projects',
    desc: 'Gain hands-on experience through practical training.',
    image: '/assets/fita/Real-Time-Projects.webp',
  },
  {
    title: 'Certification',
    desc: 'Get dual Training & Post-Training Internship certificates.',
    image: '/assets/fita/Certification.webp',
  },
  {
    title: 'Affordable Fees',
    desc: 'Quality training & internship at student-friendly prices.',
    image: '/assets/fita/Affordable-Fees.webp',
  },
  {
    title: 'Flexible Learning',
    desc: 'Choose online/classroom, timings, and learning pace.',
    image: '/assets/fita/Flexible-Learning.webp',
  },
  {
    title: 'Internship Support',
    desc: 'Guaranteed supervised internship after training complete.',
    image: '/assets/fita/Placement-Support.webp',
  },
];

const RECOMMENDED_SIDEBAR_TABS = [
  {
    id: 'itahari',
    label: 'Itahari (Head Office)',
    icon: '/assets/fita/Chennai.webp',
    filter: 'All',
  },
  {
    id: 'dharan',
    label: 'Dharan (Branch)',
    icon: '/assets/fita/Coimbatore.webp',
    filter: 'All',
  },
  {
    id: 'online',
    label: 'Live Online Training',
    icon: '/assets/fita/Bangalore.webp',
    filter: 'All',
  },
  {
    id: 'data',
    label: 'AI & Data Science',
    icon: '/assets/fita/Artificial-Intelligence.webp',
    filter: 'Data Science & AI',
  },
  {
    id: 'software',
    label: 'Software & Full Stack',
    icon: '/assets/fita/Full-Stack.webp',
    filter: 'Software & Web Development',
  },
  {
    id: 'cyber',
    label: 'Cloud & Cyber Security',
    icon: '/assets/fita/Cyber-Security.webp',
    filter: 'Cloud & Cybersecurity',
  },
  {
    id: 'design',
    label: 'UI/UX & Graphic Design',
    icon: '/assets/fita/UI-UX.png',
    filter: 'UI/UX & Creative Design',
  },
  {
    id: 'marketing',
    label: 'Digital Marketing',
    icon: '/assets/fita/Digital-Marketing.png',
    filter: 'Digital Marketing',
  },
  {
    id: 'mobile',
    label: 'Flutter, Tally & Excel',
    icon: '/assets/fita/flutter.webp',
    filter: 'Mobile & Office',
  },
];

const ACCREDITATION_LOGOS = [
  { name: 'ISO Certified', image: '/assets/fita/iso.png' },
  { name: 'ISTQB', image: '/assets/fita/istqb.png' },
  { name: 'British Council', image: '/assets/fita/british-council.png' },
  { name: 'Pearson VUE', image: '/assets/fita/pearson-uue.png' },
  { name: 'Oracle', image: '/assets/fita/oracle.png' },
  { name: 'Microsoft', image: '/assets/fita/microsoft.png' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedCourse, setSelectedCourse] = useState<Course>(COURSES[0]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Courses');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeBranchTab, setActiveBranchTab] = useState<string>('itahari');
  const [enquiryModalOpen, setEnquiryModalOpen] = useState<boolean>(false);
  const [modalDefaultCourse, setModalDefaultCourse] = useState<string | undefined>(undefined);

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      const matchesCategory =
        selectedCategory === 'All Courses' || course.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.shortTitle.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.toolsCovered.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const recommendedCourses = useMemo(() => {
    const tab = RECOMMENDED_SIDEBAR_TABS.find((t) => t.id === activeBranchTab);
    if (!tab || tab.filter === 'All') return COURSES;
    if (tab.filter === 'Mobile & Office') {
      return COURSES.filter(
        (c) =>
          c.category === 'Mobile App Development' ||
          c.category === 'Accounting & Foundation IT'
      );
    }
    return COURSES.filter((c) => c.category === tab.filter);
  }, [activeBranchTab]);

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    setCurrentPage('course-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnquiryModal = (courseTitle?: string) => {
    setModalDefaultCourse(courseTitle);
    setEnquiryModalOpen(true);
  };

  const directWhatsAppUrl = buildWhatsAppUrl({
    actionType: 'Course Enquiry',
  });

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* FITA-Style Two-Tier Header */}
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => setCurrentPage(page)}
        onSelectCourse={handleSelectCourse}
        onOpenEnquiryModal={handleOpenEnquiryModal}
      />

      {/* Main Content Router */}
      <main id="bodycontent" className="flex-1">
        {currentPage === 'course-detail' && (
          <CourseDetailView
            course={selectedCourse}
            onBack={() => setCurrentPage('courses')}
            onSelectOtherCourse={handleSelectCourse}
            allCourses={COURSES}
          />
        )}

        {currentPage === 'branches' && <BranchesView />}

        {currentPage === 'internships' && (
          <InternshipsView onSelectCourse={handleSelectCourse} />
        )}

        {currentPage === 'about' && <AboutContactView />}

        {currentPage === 'courses' && (
          <div className="bg-slate-50 min-h-screen pb-16">
            <section className="bg-[#031B33] text-white border-b border-white/10 py-12">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div className="max-w-2xl space-y-3">
                    <div className="text-xs sm:text-sm font-semibold text-[#3898FF]">
                      Blue Fox Academy Course Catalog · Itahari Head Office &amp; Dharan Branch
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                      Practical IT Training &amp; Post-Training Internship Courses
                    </h1>
                    <p className="text-sm sm:text-base text-slate-300">
                      We provide 100% practical instructor-led training and a guaranteed supervised internship after training completes. Enquire or enroll directly on WhatsApp ({ACADEMY_CONFIG.whatsappEnquiryDisplay}).
                    </p>
                  </div>

                  <div className="w-full lg:w-96">
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search Python, MERN, Data Science, UI/UX..."
                        className="w-full pl-10 pr-4 py-3 text-sm bg-[#062747] text-white placeholder:text-slate-400 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0077FF]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-8">
              <div className="flex items-center gap-1.5 p-1.5 bg-slate-200/80 rounded-xl overflow-x-auto mb-8">
                {COURSE_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#0a64a5] text-white shadow-xs'
                          : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onSelectCourse={handleSelectCourse}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {currentPage === 'home' && (
          <div>
            {/* =================================================================
                1. FITA HERO BANNER SECTION (.banner-home)
                Uses original FITA main-banner-fita.webp & hand.webp
                ("Get Your Dream IT Job in 60 Days" replaced by Training & Internship After Training Complete)
            ================================================================= */}
            <section className="banner-home bg-white pt-6 pb-10 border-b border-slate-100">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left 6 Cols: .banner-textnew */}
                  <div className="lg:col-span-6 space-y-5">
                    <h1
                      title="Blue Fox Academy"
                      className="font-display text-4xl sm:text-[45px] font-extrabold text-[#0a64a5] leading-tight"
                    >
                      Blue Fox Academy
                    </h1>

                    {/* Replaces "Get Your Dream IT Job in 60 Days" with Practical Training & Internship After Training Complete */}
                    <h2 className="font-display text-2xl sm:text-[28px] font-bold text-slate-900 leading-snug">
                      Practical <span className="text-[#0a64a5]">IT Training</span> &amp; Guaranteed{' '}
                      <span className="text-[#0a64a5]">Internship</span> After Training Complete
                    </h2>

                    {/* FITA .cnttt with arrow & hand.webp */}
                    <div className="flex items-center gap-3 pt-1">
                      <div className="w-3 h-3 border-t-2 border-r-2 border-[#0a64a5] rotate-45 shrink-0 ml-1" />
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg sm:text-[20px] font-medium text-[#767474] leading-snug">
                          Expert-led Live Online or Classroom Training &amp; Internship at{' '}
                          <button
                            type="button"
                            onClick={() => setCurrentPage('branches')}
                            className="inline-block font-extrabold text-[#e94f00] hover:underline text-xl sm:text-[24px] px-1 cursor-pointer"
                          >
                            2 Branches (Itahari &amp; Dharan)
                          </button>
                        </h3>
                        <img
                          src="/assets/fita/hand.webp"
                          alt="Blue Fox Academy Branches"
                          width={40}
                          height={40}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 object-contain inline-block"
                        />
                      </div>
                    </div>

                    {/* FITA .custom-btn-row */}
                    <div className="flex flex-wrap items-center gap-4 pt-3">
                      <a
                        href="tel:+9779802755605"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white text-[#0a64a5] border-2 border-[#0a64a5] hover:bg-[#0a64a5] hover:text-white font-mono-tabular text-base sm:text-[18px] font-bold transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        <span>+977 9802755605</span>
                      </a>

                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#0b0b0b] hover:bg-[#0a64a5] text-white text-base sm:text-[18px] font-bold transition-colors shadow-sm"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Enquire Now</span>
                      </a>
                    </div>

                    {/* Itahari Head Office & Dharan Branch Info Strip */}
                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-lg bg-[#f6faff] border border-blue-100">
                        <div className="font-bold text-[#0a64a5]">Head Office — Itahari</div>
                        <div className="text-slate-700 mt-0.5">
                          Itahari-6, Sky Plaza, 2nd Floor, Nepal
                        </div>
                        <div className="font-mono-tabular font-bold text-slate-900 mt-0.5">
                          Phone: +977 9802755605
                        </div>
                        <div className="text-[#0a64a5] font-semibold mt-0.5">
                          Class Time: 9:30 AM – 5:00 PM (Sun – Fri)
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-[#f6faff] border border-blue-100">
                        <div className="font-bold text-[#0a64a5]">Branch — Dharan</div>
                        <div className="text-slate-700 mt-0.5">
                          Dharan 15 Sadan Road / Everest Line, Meru Complex
                        </div>
                        <div className="font-mono-tabular font-bold text-slate-900 mt-0.5">
                          Phone: +977 9802755606
                        </div>
                        <div className="text-[#0a64a5] font-semibold mt-0.5">
                          Class Time: 9:30 AM – 5:00 PM (Sun – Fri)
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right 6 Cols: .bannerhomeinner with original FITA main-banner-fita.webp */}
                  <div className="lg:col-span-6">
                    <div className="bannerhomeinner flex justify-center">
                      <img
                        src="/assets/fita/main-banner-fita.webp"
                        alt="Blue Fox Academy Training and Internship"
                        referrerPolicy="no-referrer"
                        className="w-full max-w-[580px] h-auto object-contain"
                      />
                    </div>
                  </div>
                </div>

                {/* FITA 4-Card USP Details Row (.usp-details) with original FITA icons */}
                <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-5">
                  {[
                    {
                      img: '/assets/fita/students-icon.webp',
                      count: '4,500+',
                      label: 'Alumni & Interns',
                    },
                    {
                      img: '/assets/fita/course-icon.webp',
                      count: '35+',
                      label: 'Courses',
                    },
                    {
                      img: '/assets/fita/placement.webp',
                      count: '100%',
                      label: 'Post-Training Internship',
                    },
                    {
                      img: '/assets/fita/trainers-icon.webp',
                      count: '50+',
                      label: 'Expert Trainers',
                    },
                  ].map((usp, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-xl shadow-[0_4px_14px_rgba(0,0,0,0.08)] border border-slate-100 p-4 sm:p-5 flex items-center gap-4"
                    >
                      <div className="w-14 h-14 shrink-0 flex items-center justify-center">
                        <img
                          src={usp.img}
                          alt={usp.label}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 object-contain"
                        />
                      </div>
                      <div>
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0a64a5]">
                          {usp.count}
                        </h2>
                        <p className="text-xs sm:text-sm font-semibold text-slate-600">
                          {usp.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* =================================================================
                2. FITA TRUSTPILOT & GOOGLE REVIEWS SECTION (.rvsection)
                Uses original Trustpilot-logo.webp & Google-reviews.webp
            ================================================================= */}
            <div className="py-10 bg-white">
              <div className="max-w-[1000px] mx-auto px-4 sm:px-6 text-center">
                <h2 className="font-display text-2xl sm:text-[28px] font-bold text-slate-900 mb-8">
                  Trusted by <span className="text-[#0a64a5]">4,500+</span> Students Alumni
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto">
                  {/* Trustpilot */}
                  <div className="flex flex-col items-center">
                    <div className="text-sm font-semibold text-slate-700 mb-2">
                      <span className="font-bold text-[#0a64a5] text-base">4.8</span> Ratings on
                    </div>
                    <div className="bg-white rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-slate-100 px-6 py-3">
                      <img
                        src="/assets/fita/Trustpilot-logo.webp"
                        alt="Trustpilot"
                        width={190}
                        height={60}
                        referrerPolicy="no-referrer"
                        className="h-12 w-auto object-contain"
                      />
                    </div>
                  </div>

                  {/* Google Review */}
                  <div className="flex flex-col items-center">
                    <div className="text-sm font-semibold text-slate-700 mb-2">
                      <span className="font-bold text-[#0a64a5] text-base">4.9</span> Ratings on
                    </div>
                    <div className="bg-white rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-slate-100 px-6 py-3">
                      <img
                        src="/assets/fita/Google-reviews.webp"
                        alt="Google Review"
                        width={190}
                        height={60}
                        referrerPolicy="no-referrer"
                        className="h-12 w-auto object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================================
                3. FITA TOP TRENDING COURSES 35-LOGO GRID (.trusted-partners / .logo-grid)
                100% identical to user's uploaded image_598a160d.png (7x5 grid, alternating white & #e3eefc cards, real FITA logos)
            ================================================================= */}
            <section className="py-12 bg-[#f5f8fc]">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <h2 className="font-display text-2xl sm:text-[34px] font-extrabold text-center text-slate-900 mb-9">
                  Top <span className="text-[#0a64a5]">Trending Courses</span> at Blue Fox Academy
                </h2>

                {/* 7-Column Grid matching FITA & user screenshot */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-5">
                  {TRENDING_COURSE_LOGOS.map((item, idx) => {
                    const targetCourse =
                      COURSES.find((c) => c.id === item.courseId) || COURSES[0];
                    // FITA CSS: .logo-grid a:nth-child(2n) .logo-item has light blue background
                    const isEven = (idx + 1) % 2 === 0;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectCourse(targetCourse)}
                        className={`rounded-xl p-4 flex flex-col items-center justify-center text-center min-h-[138px] shadow-[0_4px_8px_rgba(0,0,0,0.08)] hover:scale-105 hover:shadow-[0_6px_14px_rgba(0,0,0,0.16)] transition-all duration-300 cursor-pointer ${
                          isEven ? 'bg-[#e3eefc]' : 'bg-white'
                        }`}
                      >
                        <div className="h-14 flex items-center justify-center mb-2.5">
                          <img
                            src={item.image}
                            alt={`${item.name} in Blue Fox Academy`}
                            referrerPolicy="no-referrer"
                            className="max-h-13 max-w-[110px] w-auto object-contain"
                          />
                        </div>
                        <p className="text-xs sm:text-[13px] font-bold text-slate-900 leading-snug">
                          {item.name}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* =================================================================
                4. FITA SYLLABUS & "WHY BLUE FOX ACADEMY?" SECTION (.syllabusSec)
                Uses original 6 FITA 50x50 .li-icon images
            ================================================================= */}
            <section className="py-14 bg-white" id="syllabus">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  {/* Left 8 Columns: .syllabusInner */}
                  <div className="lg:col-span-8 space-y-6">
                    <div className="home-content space-y-4">
                      <h2 className="font-display text-2xl sm:text-[30px] font-extrabold text-[#031B33]">
                        Blue Fox Academy - # 1 Training Institute with Internship
                      </h2>
                      <p className="text-sm sm:text-[16px] text-slate-700 leading-relaxed text-justify">
                        Blue Fox Academy is a leading IT Training and Internship institution managed by IT veterans with extensive experience in global tech enterprises. We operate from our <strong>Head Office in Itahari (Itahari-6, Sky Plaza, 2nd Floor, Nepal)</strong> and our <strong>Branch in Dharan (Dharan 15 Sadan Road / Everest Line, Meru Complex)</strong>. Our practical approach towards training enables students to gain real-time exposure to competitive technologies, and we provide a <strong>guaranteed supervised internship after training completes</strong> so students gain real corporate project experience under senior mentors.
                      </p>

                      <h2 className="font-display text-2xl sm:text-[30px] font-extrabold text-[#031B33] pt-2">
                        Why Blue Fox Academy?
                      </h2>

                      {/* FITA .ht-list with original 50x50 FITA icon images */}
                      <ul className="space-y-4 pt-1">
                        {[
                          {
                            img: '/assets/fita/students-launch.webp',
                            content: (
                              <span>
                                Helped <strong>4,500+</strong> students launch successful IT skills &amp; post-training internships, turning their dreams into reality.
                              </span>
                            ),
                          },
                          {
                            img: '/assets/fita/Placement-1.webp',
                            content: (
                              <span>
                                Highly focused practical learning with our exclusive <strong>small-batch</strong> class sizes for individual mentorship.
                              </span>
                            ),
                          },
                          {
                            img: '/assets/fita/industry-partners.webp',
                            content: (
                              <span>
                                Guaranteed <strong>Supervised Real-Time Internship</strong> provided immediately after your training completes.
                              </span>
                            ),
                          },
                          {
                            img: '/assets/fita/Project.webp',
                            content: (
                              <span>
                                <strong>Real-world projects</strong>, Practical expertise, Unwavering post-training internship mentorship &amp; Many more.
                              </span>
                            ),
                          },
                          {
                            img: '/assets/fita/Trainers.webp',
                            content: (
                              <span>
                                <strong>Trainers from leading IT companies</strong> providing practical training with real-time projects.
                              </span>
                            ),
                          },
                          {
                            img: '/assets/fita/Location.webp',
                            content: (
                              <span>
                                Branches at <strong>Itahari Head Office</strong> – Itahari-6, Sky Plaza, 2nd Floor (<strong>+977 9802755605</strong>) and <strong>Dharan Branch</strong> – Dharan 15 Sadan Road / Everest Line, Meru Complex (<strong>+977 9802755606</strong>).
                              </span>
                            ),
                          },
                        ].map((li, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors"
                          >
                            <img
                              src={li.img}
                              alt="Blue Fox Academy"
                              width={50}
                              height={50}
                              referrerPolicy="no-referrer"
                              className="w-[50px] h-[50px] object-contain shrink-0"
                            />
                            <span className="text-sm sm:text-[16px] text-slate-800 leading-relaxed">
                              {li.content}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right 4 Columns: +977 Enquiry Form redirecting to WhatsApp +977-9702755605 */}
                  <div className="lg:col-span-4">
                    <EnquiryFormCard
                      defaultActionType="Course Enquiry"
                      title="Enquire for Training & Internship"
                      subtitle="Use country code +977 to connect directly with our Itahari Head Office & Dharan Branch on WhatsApp (+977-9702755605)."
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================================
                5. FITA DEEP INDIGO/NAVY 6-FEATURE SECTION + INSTRUCTOR BOX (.ft_sect)
                Uses original 6 FITA 100x100 feature images & FITA-Academy-Training-Institute.webp
            ================================================================= */}
            <section className="ft_sect">
              <div className="bg-[#282568] text-white pt-16 pb-44 px-4 sm:px-6 text-center">
                <div className="max-w-[1240px] mx-auto">
                  <p className="text-sm sm:text-base text-[#e3eefd] max-w-2xl mx-auto mb-10">
                    Learn from industry experts, work on live projects, and complete a guaranteed supervised internship after your training completes.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                    {FITA_SIX_FEATURES.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col items-center text-center p-3"
                      >
                        <img
                          src={feat.image}
                          alt={feat.title}
                          width={100}
                          height={100}
                          referrerPolicy="no-referrer"
                          className="w-22 h-22 object-contain mb-3"
                        />
                        <h3 className="font-display text-base sm:text-lg font-bold text-[#e3eefd] mb-1.5">
                          {feat.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                          {feat.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Overlapping White Instructor Callout Box (.ft_instructor-box) */}
              <div className="max-w-[920px] mx-auto px-4 sm:px-6 -mt-36 relative z-10">
                <div className="bg-white rounded-2xl shadow-[0_6px_20px_rgba(0,0,0,0.15)] border border-slate-100 pl-6 sm:pl-10 pr-6 pt-6 pb-0 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
                  <div className="space-y-5 py-4 text-center md:text-left flex-1">
                    <h3 className="font-display text-2xl sm:text-[28px] font-extrabold text-slate-900 leading-snug">
                      Upskill at <span className="text-[#0a64a5]">Blue Fox Academy</span> with Practical Training &amp;{' '}
                      <span className="text-[#e94f00]">Internship After Training</span>!
                    </h3>

                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5">
                      <a
                        href="tel:+9779802755605"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white text-[#0a64a5] border-2 border-[#0a64a5] hover:bg-[#0a64a5] hover:text-white font-mono-tabular text-sm sm:text-base font-bold transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        <span>+977 9802755605</span>
                      </a>

                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#0b0b0b] hover:bg-[#0a64a5] text-white text-sm sm:text-base font-bold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Request a Call Back</span>
                      </a>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-end justify-center">
                    <img
                      src="/assets/fita/FITA-Academy-Training-Institute.webp"
                      alt="Blue Fox Academy Instructor"
                      width={310}
                      height={340}
                      referrerPolicy="no-referrer"
                      className="w-[240px] sm:w-[280px] h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================================
                6. FITA "EXPERT-RECOMMENDED COURSES" WITH LEFT CITY/BRANCH LIST & COURSE IMAGE CARDS (.bcourseslist)
            ================================================================= */}
            <section className="py-16 bg-white">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                  <h2 className="font-display text-2xl sm:text-[35px] font-extrabold text-slate-900">
                    <span className="text-[#0a64a5]">Expert-Recommended Courses</span> at Blue Fox Academy
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentPage('courses');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#e6eefc] text-[#196ae5] hover:bg-[#196ae5] hover:text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    <span>View All Courses</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left 3 Columns: FITA .city-list with real city/course icon images */}
                  <div className="lg:col-span-3 bg-slate-50 rounded-xl border border-slate-200/80 p-3 space-y-2">
                    {RECOMMENDED_SIDEBAR_TABS.map((tab) => {
                      const isActive = activeBranchTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveBranchTab(tab.id)}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-left transition-all cursor-pointer ${
                            isActive
                              ? 'bg-[#196ae5] text-white shadow-sm'
                              : 'bg-white hover:bg-slate-100 text-slate-800 shadow-2xs'
                          }`}
                        >
                          <div className="flex items-center gap-3 truncate">
                            <img
                              src={tab.icon}
                              alt={tab.label}
                              width={28}
                              height={28}
                              referrerPolicy="no-referrer"
                              className="w-7 h-7 rounded-full object-contain bg-white p-0.5 shrink-0"
                            />
                            <span className="text-xs sm:text-sm font-bold truncate">
                              {tab.label}
                            </span>
                          </div>
                          <ChevronRight className="w-4 h-4 shrink-0" />
                        </button>
                      );
                    })}
                  </div>

                  {/* Right 9 Columns: FITA .course-card Grid with real FITA course thumbnails */}
                  <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recommendedCourses.map((course) => (
                      <CourseCard
                        key={course.id}
                        course={course}
                        onSelectCourse={handleSelectCourse}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================================
                7. FITA "MASTER PROGRAM AT BLUE FOX ACADEMY" BANNER (.m_learning-section)
                Uses original Master-Program-at-FITA-Academy.webp
            ================================================================= */}
            <section className="py-10 bg-slate-50">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#031B33]">
                      Master Program &amp; Post-Training Internship at Blue Fox Academy
                    </h2>

                    <div className="space-y-3 text-sm sm:text-base text-slate-700">
                      <p className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-[#036ad1] shrink-0" />
                        <span>Mentorship from Real-World Industry Experts</span>
                      </p>
                      <p className="flex items-center gap-3">
                        <Video className="w-5 h-5 text-[#036ad1] shrink-0" />
                        <span>Career &amp; Portfolio Accelerator Add-ons</span>
                      </p>
                      <p className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-[#036ad1] shrink-0" />
                        <span>Lifetime Learning Benefits with 4,500+ Alumni Network</span>
                      </p>
                      <p className="flex items-center gap-3">
                        <Trophy className="w-5 h-5 text-[#036ad1] shrink-0" />
                        <span>Guaranteed Supervised Internship After Training Completes!</span>
                      </p>
                      <p className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-[#036ad1] shrink-0" />
                        <span>Hands-on Learning with Real-World Projects</span>
                      </p>
                    </div>

                    <div className="pt-3">
                      <a
                        href={buildWhatsAppUrl({
                          actionType: 'Internship Application',
                          message: 'I want to explore the Master Program & Post-Training Internship at Blue Fox Academy.',
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#036ad1] hover:bg-[#0077FF] text-white text-sm font-bold transition-colors shadow-sm"
                      >
                        <span>Explore Master Program →</span>
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex justify-center">
                    <img
                      src="/assets/fita/Master-Program-at-FITA-Academy.webp"
                      alt="Master Program at Blue Fox Academy"
                      referrerPolicy="no-referrer"
                      className="w-full max-w-[420px] h-auto rounded-xl object-contain"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================================
                8. FITA STUDENT TESTIMONIALS SECTION (.NewTestimonialSec)
                (Placed Students page & button removed per user instruction)
            ================================================================= */}
            <section className="py-14 bg-white" id="NewTestimonial-review">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <h2 className="font-display text-2xl sm:text-[34px] font-extrabold text-center text-slate-900 mb-10">
                  <span className="text-[#0a64a5]">Students&apos; Success Stories</span> at Blue Fox Academy
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {STUDENT_TESTIMONIALS.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-xl border border-slate-200 p-6 shadow-[0_4px_12px_rgba(0,0,0,0.06)] space-y-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-full bg-[#0a64a5] text-white font-display text-lg font-extrabold flex items-center justify-center shrink-0">
                          {item.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-slate-900">
                            {item.name}
                          </h3>
                          <div className="flex items-center gap-2 text-xs">
                            <span className="text-amber-400 text-sm">★★★★★</span>
                            <span className="text-slate-500">· {item.campus}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-slate-700 leading-relaxed">
                        {item.quote}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* =================================================================
                9. FITA "MASTER IN-DEMAND SKILLS" COURSE GUIDE + ORIGINAL ACCREDITATION LOGOS (.accrediation)
            ================================================================= */}
            <section className="py-12 bg-slate-50 border-t border-slate-200">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10">
                <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-2xs">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                    Master In-Demand Skills for a High-Paying Career with Blue Fox Academy
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    At Blue Fox Academy (Head Office: <strong>Itahari-6, Sky Plaza, 2nd Floor, Nepal</strong> &amp; Branch: <strong>Dharan 15 Sadan Road / Everest Line, Meru Complex</strong>), we offer a wide range of courses designed to equip you with the most in-demand skills and a guaranteed supervised internship after training completes:
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 pt-2 list-disc pl-5">
                    <li>
                      <strong>Digital Marketing:</strong> Learn key areas such as Search Engine Optimization (SEO), Social Media Marketing, Content Strategy, and Paid Advertising, followed by a 1-month agency internship.
                    </li>
                    <li>
                      <strong>Data Analytics:</strong> This course uses Power BI, Tableau, SQL, and Excel tools to analyze and translate complicated data into insights businesses use to make informed decisions.
                    </li>
                    <li>
                      <strong>Data Science &amp; Artificial Intelligence:</strong> Covers data preprocessing, machine learning, neural networks, deep learning, statistical analysis, and Generative AI solutions.
                    </li>
                    <li>
                      <strong>AWS &amp; DevOps:</strong> Discover cloud computing services and integration of development and IT operations using Docker, Kubernetes, Terraform, and Jenkins.
                    </li>
                    <li>
                      <strong>Full Stack Development (MERN / Python / Java):</strong> Comprehensive front-end and back-end development with HTML, CSS, JavaScript, React, Node.js, Python Django, Java Spring Boot, and MongoDB/SQL.
                    </li>
                    <li>
                      <strong>Cyber Security &amp; Ethical Hacking:</strong> Master ethical hacking techniques, VAPT penetration testing, network security, and CCNA fundamentals to safeguard businesses from cyber threats.
                    </li>
                    <li>
                      <strong>UI UX &amp; Graphic Design:</strong> Learn user interface and user experience design in Figma along with visual communication in Photoshop, Illustrator, InDesign, and Premiere Pro.
                    </li>
                    <li>
                      <strong>Tally &amp; Advanced Excel:</strong> Manage financial accounts, VAT/GST/TDS compliance, inventory, pivot tables, macros, and MIS financial reports.
                    </li>
                  </ul>
                </div>

                {/* FITA Accreditations Section with original downloaded FITA accreditation logos */}
                <div className="text-center space-y-6 pt-2">
                  <h3 className="font-display text-2xl font-extrabold text-slate-900">
                    Accreditations
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 items-center">
                    {ACCREDITATION_LOGOS.map((acc, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-center h-20"
                      >
                        <img
                          src={acc.image}
                          alt={acc.name}
                          width={160}
                          height={54}
                          referrerPolicy="no-referrer"
                          className="max-h-12 w-auto object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* FITA Two-Tier Footer ("Our Branches" Blue Section + Dark #1a1a1a Bottom Footer) */}
      <Footer
        onNavigate={(page) => setCurrentPage(page)}
        onSelectCourse={handleSelectCourse}
      />

      {/* Floating WhatsApp Quick Action Button (+977-9702755605) */}
      <a
        href={directWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp +977-9702755605"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0a64a5] hover:bg-[#0077FF] text-white text-xs sm:text-sm font-bold shadow-xl border border-white/20 transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp Enquiry</span>
      </a>

      {/* Quick Course Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        defaultCourse={modalDefaultCourse}
      />
    </div>
  );
}
