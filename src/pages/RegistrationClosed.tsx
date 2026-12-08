import React from 'react';
import { Link } from 'react-router-dom';
import { getRegistrationCloseLabel } from '../config/registrationConfig';
import { 
  AlertTriangle, 
  Calendar, 
  ShieldCheck, 
  FileText, 
  ArrowLeft, 
  Home 
} from 'lucide-react';

export default function RegistrationClosed() {
  const closeLabel = getRegistrationCloseLabel();
  return (
    <div className="bg-slate-900 text-slate-100 font-sans min-h-screen flex items-center justify-center p-4 sm:p-8">
      
      {/* MAIN CONTAINER CARD */}
      <div className="max-w-2xl w-full bg-[#001f33]/80 backdrop-blur-md border border-[#00476D] rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 text-center relative overflow-hidden">
        
        {/* Subtle Background Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#0076b6]/20 rounded-full blur-3xl pointer-events-none" />

        {/* TOP ALERT ICON */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 shadow-inner">
            <AlertTriangle className="w-8 h-8" />
          </div>
        </div>

        {/* REGISTRATION CLOSED PILL BADGE */}
        <div className="inline-block">
          <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
            REGISTRATION CLOSED
          </span>
        </div>

        {/* EXAM TITLE */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Recruitment of 80 Special Primary Teachers
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 uppercase tracking-wider font-semibold">
            Advt. No. 02/2026 | Manipur Staff Selection Commission
          </p>
        </div>

        {/* TWO-COLUMN STATUS TILES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          
          {/* Registration Deadline Tile */}
          <div className="bg-[#002b47]/60 border border-[#00476D] rounded-2xl p-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shrink-0 mt-0.5">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider block">
                REGISTRATION DEADLINE
              </span>
              <span className="text-sm font-bold text-white block mt-0.5">
                {closeLabel ? closeLabel.date : 'September 06, 2026'}
              </span>
              <span className="text-xs font-medium text-rose-400 block mt-1">
                {closeLabel ? `Concluded (${closeLabel.time})` : 'Concluded (05:00 PM)'}
              </span>
            </div>
          </div>

          {/* Correction Window Tile */}
          <div className="bg-[#002b47]/60 border border-[#00476D] rounded-2xl p-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider block">
                CORRECTION WINDOW
              </span>
              <span className="text-sm font-bold text-white block mt-0.5">
                To Be Announced
              </span>
              <span className="text-xs font-medium text-emerald-400 block mt-1">
                Access details via portal
              </span>
            </div>
          </div>

        </div>

        {/* INSTRUCTIONS CARD */}
        <div className="bg-[#002b47]/40 border border-[#00476D]/60 rounded-2xl p-5 text-left space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <FileText className="w-4 h-4" />
            <span>Important Instructions for Registered Candidates</span>
          </div>
          
          <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
            <li>
              Ensure you have successfully completed the fee payment and printed your confirmation page before the deadline.
            </li>
            <li>
              Keep a safe printout of your submitted application form and transaction receipt for document verification.
            </li>
            <li>
              Admit cards and CBT examination schedules will be issued strictly through the official MSSC portal.
            </li>
          </ul>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            to="/login"
            className="w-full sm:w-auto px-6 py-3 rounded-full border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-sm font-bold transition flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Go to Candidate Login
          </Link>

          <Link
            to="/"
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#0076b6] hover:bg-[#005c8f] text-white text-sm font-bold shadow-lg shadow-[#0076b6]/20 transition flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" /> Return to MSSC Home
          </Link>
        </div>

      </div>
    </div>
  );
}