import React from 'react';
import { X, Lock, ArrowLeft, ShieldCheck, EyeOff, KeyRound, Server } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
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
            <div className="w-8 h-8 rounded-xl bg-nordic-teal/20 text-nordic-teal flex items-center justify-center border border-nordic-teal/30">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white font-display">Privacy Policy</h3>
              <p className="text-[10px] text-slate-400">Zero-Logs & Cryptographic Privacy</p>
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
          <div className="p-3 rounded-2xl bg-nordic-teal/10 border border-nordic-teal/30 flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-nordic-teal flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-200">
              Alpha Plus VPN operates under a strict <strong>Zero-Logs Policy</strong>. We believe your online activity belongs to you alone.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-black text-white uppercase tracking-wider">
              1. What We NEVER Log:
            </h4>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center gap-2 text-rose-300">
                <EyeOff className="w-4 h-4 text-rose-400" />
                <span>No Browsing History</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center gap-2 text-rose-300">
                <KeyRound className="w-4 h-4 text-rose-400" />
                <span>No IP Connection Logs</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center gap-2 text-rose-300">
                <Server className="w-4 h-4 text-rose-400" />
                <span>No DNS Queries</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center gap-2 text-rose-300">
                <Lock className="w-4 h-4 text-rose-400" />
                <span>No Traffic Destination</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1">
              2. End-to-End Encryption
            </h4>
            <p className="text-[11px] text-slate-300">
              All communications are encrypted using modern ChaCha20-Poly1305 and AES-256-GCM cipher suites via NordLynx (WireGuard) and OpenVPN protocols.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1">
              3. DNS Leak & IPv6 Protection
            </h4>
            <p className="text-[11px] text-slate-300">
              Alpha Plus VPN routes all DNS requests through private, encrypted Anycast resolvers to prevent ISP tracking and IPv6 leaks.
            </p>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="flex-shrink-0 p-4 border-t border-slate-800 bg-[#060C18] flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-nordic-teal to-nordic-cyan text-slate-950 font-black rounded-2xl text-xs shadow-neon-green border border-white/20 cursor-pointer"
          >
            I Understand & Agree
          </button>
        </div>
      </div>
    </div>
  );
};
