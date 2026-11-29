import React from 'react';
import { X } from 'lucide-react';
import { EnquiryFormCard } from './EnquiryFormCard';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCourse?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  defaultCourse,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Course Enquiry and Enrollment"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-lg">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-[#031B33] text-white border border-white/20 flex items-center justify-center hover:bg-[#0077FF] transition-colors cursor-pointer shadow-md"
        >
          <X className="w-4 h-4" />
        </button>

        <EnquiryFormCard
          defaultCourse={defaultCourse}
          defaultActionType="Course Enquiry"
          title="Enquire or Enroll at Blue Fox Academy"
          subtitle="Select your course and preferred branch (Itahari Head Office or Dharan Branch) to connect on WhatsApp (+977-9702755605)."
        />
      </div>
    </div>
  );
};
