import React from 'react';
import { X, FileText, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-lg max-h-[90vh] sm:max-h-[85vh] bg-[#091122] border border-slate-700/90 rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex-shrink-0 px-4 py-3.5 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              title="Go Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-xl bg-nordic-blue/20 text-nordic-cyan flex items-center justify-center border border-nordic-blue/30">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white font-display">Terms of Service</h3>
              <p className="text-[10px] text-slate-400">Alpha Plus VPN User Agreement</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs text-slate-300 leading-relaxed no-scrollbar">
          <div className="p-3 rounded-2xl bg-nordic-blue/10 border border-nordic-blue/30 flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-nordic-cyan flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-200">
              By using Alpha Plus VPN, you agree to these transparent terms designed to protect your privacy and guarantee high-speed encrypted connectivity.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1">
              1. Acceptable Use & Fair Bandwidth
            </h4>
            <p className="text-[11px] text-slate-300">
              Alpha Plus VPN provides unmetered encrypted bandwidth for personal, business, and privacy use. You agree not to use the service for illegal distribution, cyberattacks, or network impairment.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1">
              2. Zero-Logs Commitment
            </h4>
            <p className="text-[11px] text-slate-300">
              We do not monitor, record, or store your browsing traffic, DNS queries, visited websites, or connection timestamps. Your encrypted tunnel is private and cryptographically sealed.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1">
              3. Service Availability & Performance
            </h4>
            <p className="text-[11px] text-slate-300">
              Alpha Plus VPN operates across 60+ global data centers with 99.9% uptime. Speeds may vary depending on local Wi-Fi, distance to server, and network congestion.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1">
              4. Pritunl & Open-Source Integration
            </h4>
            <p className="text-[11px] text-slate-300">
              Alpha Plus VPN integrates with Pritunl Zero-Trust clusters and WireGuard / OpenVPN protocols. Users importing custom profiles are responsible for their server endpoint credentials.
            </p>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="flex-shrink-0 p-4 border-t border-slate-800 bg-[#060C18] flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 bg-nordic-blue text-white font-black rounded-2xl text-xs shadow-md border border-white/20 cursor-pointer"
          >
            I Understand & Agree
          </button>
        </div>
      </div>
    </div>
  );
};
