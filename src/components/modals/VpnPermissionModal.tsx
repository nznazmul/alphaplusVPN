import React from 'react';
import { useVpn } from '../../context/VpnContext';
import { 
  KeyRound, 
  ShieldCheck, 
  ShieldAlert, 
  Check, 
  X, 
  Lock, 
  Smartphone, 
  Info,
  CheckCircle2
} from 'lucide-react';

interface VpnPermissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAllow: () => void;
}

export const VpnPermissionModal: React.FC<VpnPermissionModalProps> = ({
  isOpen,
  onClose,
  onAllow,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      {/* Android System Security Style Modal */}
      <div className="w-full max-w-sm bg-[#0B132B] border-2 border-nordic-cyan/50 rounded-3xl p-5 shadow-[0_10px_40px_rgba(0,229,255,0.25)] animate-in zoom-in-95 duration-200 flex flex-col relative overflow-hidden">
        
        {/* Top Glow Ambient */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-nordic-cyan via-nordic-teal to-nordic-blue"></div>

        {/* Android System Header Tag */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-nordic-cyan bg-nordic-cyan/15 px-2 py-0.5 rounded-md border border-nordic-cyan/30 flex items-center gap-1">
            <Smartphone className="w-3 h-3" />
            Android System Permission
          </span>
          <span className="text-[10px] text-slate-400 font-mono">VpnService.prepare()</span>
        </div>

        {/* Hero Icon */}
        <div className="flex flex-col items-center text-center mb-4">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-nordic-cyan/20 to-nordic-blue/30 border-2 border-nordic-cyan/40 flex items-center justify-center shadow-neon-cyan mb-3">
            <KeyRound className="w-8 h-8 text-nordic-cyan animate-pulse" />
          </div>
          <h3 className="text-base font-black text-white font-display">
            Connection Request
          </h3>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            <strong className="text-white">Alpha Plus VPN</strong> wants to set up a secure encrypted VPN tunnel to route your device traffic through our high-speed servers.
          </p>
        </div>

        {/* What this allows list */}
        <div className="bg-slate-950/80 rounded-2xl p-3 border border-slate-800 space-y-2 mb-4 text-xs">
          <div className="flex items-start gap-2 text-slate-200">
            <CheckCircle2 className="w-4 h-4 text-nordic-teal flex-shrink-0 mt-0.5" />
            <span>Encrypts Wi-Fi, cellular, and app traffic with AES-256</span>
          </div>
          <div className="flex items-start gap-2 text-slate-200">
            <CheckCircle2 className="w-4 h-4 text-nordic-teal flex-shrink-0 mt-0.5" />
            <span>Hides your real IP address & physical location</span>
          </div>
          <div className="flex items-start gap-2 text-slate-200">
            <CheckCircle2 className="w-4 h-4 text-nordic-teal flex-shrink-0 mt-0.5" />
            <span>
              <strong className="text-nordic-cyan">🔑 icon</strong> appears in status bar when VPN is active
            </span>
          </div>
        </div>

        {/* Security Note */}
        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-5 bg-slate-900/60 p-2 rounded-xl border border-slate-800/80">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
          <span>Strict Zero-Logs Policy • Cryptographically verified</span>
        </div>

        {/* Dual Actions: Deny / Allow */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={onClose}
            className="py-3 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-2xl text-xs transition-colors cursor-pointer text-center"
          >
            Cancel
          </button>
          <button
            onClick={onAllow}
            className="py-3 px-4 bg-gradient-to-r from-nordic-teal via-[#00E5FF] to-nordic-blue text-slate-950 font-black rounded-2xl text-xs shadow-neon-cyan hover:brightness-110 border border-white/40 cursor-pointer text-center transition-all transform active:scale-95 flex items-center justify-center gap-1.5"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>Allow & Connect</span>
          </button>
        </div>
      </div>
    </div>
  );
};
