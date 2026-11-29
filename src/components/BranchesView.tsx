import React from 'react';
import {
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  MessageCircle,
  Building2,
  ArrowUpRight,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  BRANCHES,
  buildWhatsAppUrl,
} from '../data/academyData';
import { EnquiryFormCard } from './EnquiryFormCard';

export const BranchesView: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Header Banner */}
      <section className="bg-[#031B33] text-white border-b border-white/10 py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs sm:text-sm font-semibold text-[#3898FF]">
              Blue Fox Academy Campuses · Koshi Province, Nepal
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Head Office Itahari & Dharan Branch Locations
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Visit our practical coding & creative labs at Sky Plaza (Itahari-6) or Meru Complex (Dharan-15) for free career counseling, demo sessions, and batch enrollment.
            </p>
          </div>
        </div>
      </section>

      {/* Branch Cards + Enquiry Form */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            {BRANCHES.map((branch) => {
              const visitWhatsappUrl = buildWhatsAppUrl({
                actionType: 'Branch Visit',
                branch: `${branch.title} (${branch.address})`,
                message: `I would like to schedule a campus visit and counseling session at ${branch.title}.`,
              });

              return (
                <article
                  key={branch.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                >
                  <div className="bg-[#031B33] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#0077FF]/20 border border-[#0077FF]/40 flex items-center justify-center text-[#3898FF] shrink-0">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#3898FF]">
                          {branch.type} · {branch.city}, Nepal
                        </div>
                        <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                          {branch.title}
                        </h2>
                      </div>
                    </div>

                    <a
                      href={`tel:${branch.phoneDial}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0077FF] hover:bg-[#0062D6] text-xs sm:text-sm font-mono-tabular font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <Phone className="w-4 h-4" />
                      <span>{branch.phoneDisplay}</span>
                    </a>
                  </div>

                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                        <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#0077FF]" />
                          <span>Campus Address</span>
                        </div>
                        <div className="text-sm font-bold text-slate-900">
                          {branch.address}
                        </div>
                        <div className="text-xs text-slate-600">
                          {branch.landmark}
                        </div>
                      </div>

                      <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                        <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-[#0077FF]" />
                          <span>Direct Phone & Lab Timings</span>
                        </div>
                        <div className="text-sm font-mono-tabular font-bold text-slate-900">
                          Our Phone Number: {branch.phoneDisplay}
                        </div>
                        <div className="text-xs text-slate-600 flex items-center gap-1.5 pt-0.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{branch.hours}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display text-sm font-bold text-slate-900 mb-3">
                        Lab Infrastructure & Student Facilities at {branch.title}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {branch.facilities.map((facility, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#0077FF] shrink-0 mt-0.5" />
                            <span>{facility}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={visitWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0077FF] hover:bg-[#0062D6] rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Enquire for {branch.city} Batch on WhatsApp ({ACADEMY_CONFIG.whatsappEnquiryDisplay})</span>
                      </a>

                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          branch.address + ' Blue Fox Academy'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                      >
                        <MapPin className="w-4 h-4 text-[#0077FF]" />
                        <span>Open in Google Maps</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <EnquiryFormCard
              defaultActionType="Branch Visit"
              title="Book a Free Demo Class or Campus Visit"
              subtitle="Choose Itahari Head Office or Dharan Branch and connect with our team on WhatsApp (+977-9702755605)."
            />
          </div>
        </div>
      </div>
    </div>
  );
};
