import React from 'react';
import {
  Code2,
  Terminal,
  BrainCircuit,
  TrendingUp,
  Palette,
  ShieldCheck,
  Cloud,
  Smartphone,
  Layers,
  CheckSquare,
  Calculator,
  MessageCircle,
} from 'lucide-react';
import { Course, buildWhatsAppUrl } from '../data/academyData';

interface CourseCardProps {
  course: Course;
  onSelectCourse: (course: Course) => void;
}

export const CourseIcon: React.FC<{ iconKey: string; className?: string }> = ({
  iconKey,
  className = 'w-5 h-5',
}) => {
  switch (iconKey) {
    case 'code':
      return <Code2 className={className} />;
    case 'terminal':
      return <Terminal className={className} />;
    case 'brain':
      return <BrainCircuit className={className} />;
    case 'trending':
      return <TrendingUp className={className} />;
    case 'palette':
      return <Palette className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'cloud':
      return <Cloud className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'check':
      return <CheckSquare className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    default:
      return <Code2 className={className} />;
  }
};

export const CourseCard: React.FC<CourseCardProps> = ({ course, onSelectCourse }) => {
  const whatsappUrl = buildWhatsAppUrl({
    actionType: 'Course Enrollment',
    courseName: course.title,
  });

  return (
    <article className="bg-white rounded-xl shadow-[0_5px_15px_rgba(0,0,0,0.1)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between border border-slate-100">
      <div>
        {/* FITA .course-image with real downloaded FITA course banner image & "Trending" badge */}
        <div
          onClick={() => onSelectCourse(course)}
          className="relative w-full h-[200px] overflow-hidden cursor-pointer bg-slate-100"
        >
          <img
            src={course.bannerImage}
            alt={course.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3 bg-[#0a64a5] text-white text-xs font-bold px-3 py-1 rounded-md shadow-sm">
            Trending
          </div>
          <div className="absolute bottom-2.5 right-2.5 bg-[#031B33]/90 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded">
            + Internship After Training
          </div>
        </div>

        {/* FITA .course-details */}
        <div className="p-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <img
              src={course.logoImage}
              alt={course.shortTitle}
              referrerPolicy="no-referrer"
              className="w-8 h-8 object-contain shrink-0"
            />
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 leading-snug">
              <button
                type="button"
                onClick={() => onSelectCourse(course)}
                className="text-left hover:text-[#0a64a5] transition-colors cursor-pointer"
              >
                {course.title}
              </button>
            </h3>
          </div>

          <div className="text-xs text-slate-600 space-y-1 pt-1 border-t border-slate-100">
            <div>
              <strong>Training:</strong> {course.trainingDuration} ({course.totalHours})
            </div>
            <div className="text-[#0a64a5] font-semibold">
              <strong>After Training:</strong> {course.internshipDuration}
            </div>
          </div>

          {/* FITA .course-rating */}
          <div className="flex items-center gap-2 pt-1">
            <span className="text-amber-400 text-sm tracking-wide">★★★★★</span>
            <span className="text-xs font-semibold text-slate-600">
              {course.reviewsCount.toLocaleString()} Ratings
            </span>
          </div>
        </div>
      </div>

      {/* FITA .course-button & WhatsApp Enroll */}
      <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2 border-t border-slate-100">
        <button
          type="button"
          onClick={() => onSelectCourse(course)}
          className="text-xs sm:text-sm font-bold text-[#0a64a5] hover:underline cursor-pointer"
        >
          View Course →
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#0a64a5] hover:bg-[#0077FF] rounded-md transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Enroll on WhatsApp</span>
        </a>
      </div>
    </article>
  );
};
