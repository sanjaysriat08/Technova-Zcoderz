import React from 'react';
import { useApp } from '../../context/AppContext';
import { User, Shield, Mail, Key, Clock, Award } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { openFilteredModal } = useApp();

  return (
    <div className="space-y-6 pb-12 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs flex flex-col sm:flex-row items-center gap-6">
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300"
          alt="Sanjay Sri A T"
          className="w-24 h-24 rounded-full object-cover ring-4 ring-purple-600/30 shadow-lg"
        />
        <div className="text-center sm:text-left space-y-1">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Sanjay Sri A T
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold">
              Super Administrator
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Head of Campus Governance & Grievance Redressal Committee
          </p>
          <p className="text-xs text-purple-700 font-mono pt-1">
            📧 sanjaysri@admin.campusvoice.edu
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Security & Access */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Key className="w-4 h-4 text-purple-600" />
            Security Credentials & MFA
          </h3>

          <div className="space-y-3 text-xs font-medium">
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div>
                <p className="font-bold text-slate-800">Two-Factor Authentication (2FA)</p>
                <p className="text-[11px] text-slate-400">Hardware YubiKey + Google Authenticator</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                Active
              </span>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div>
                <p className="font-bold text-slate-800">Password Last Changed</p>
                <p className="text-[11px] text-slate-400">14 Days ago</p>
              </div>
              <button
                onClick={() => openFilteredModal('Password Reset Dialog', 'status', 'All')}
                className="px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 font-bold text-xs hover:bg-purple-100 transition-colors"
              >
                Change
              </button>
            </div>
          </div>
        </div>

        {/* Audit Log Activity */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-purple-600" />
            Admin Audit Log Activity
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <p className="font-bold text-slate-800">Reassigned Ticket #CV-8902 to Mess Cell</p>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Today at 09:15 AM</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <p className="font-bold text-slate-800">Approved Resolution for Ticket #CV-8904</p>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Yesterday at 04:30 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
