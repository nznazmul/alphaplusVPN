import React, { useState } from 'react';
import { useVpn } from '../../context/VpnContext';
import { TermsModal } from '../modals/TermsModal';
import { PrivacyModal } from '../modals/PrivacyModal';
import { 
  X, 
  FileText, 
  Lock, 
  ShieldCheck, 
  Gauge, 
  Terminal, 
  Settings, 
  Share2, 
  Globe, 
  Crown, 
  ChevronRight, 
  HelpCircle, 
  Smartphone,
  ExternalLink,
  Sparkles
} from 'lucide-react';

interface LeftSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({ isOpen, onClose }) => {
  const { setActiveTab } = useVpn();
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  if (!isOpen) return null;

  const navigateTo = (tab: string) => {
    setActiveTab(tab);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity animate-in fade-in cursor-pointer"
      />

      {/* Left Sidebar Container */}
      <div className="absolute inset-y-0 left-0 max-w-[85%] w-[320px] bg-[#070D1C] border-r border-slate-700/80 shadow-[15px_0_40px_rgba(0,0,0,0.8)] flex flex-col z-50 animate-in slide-in-from-left duration-300">
        
        {/* Top Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-nordic-cyan via-[#00B4D8] to-nordic-blue flex items-center justify-center shadow-neon-cyan border border-white/20">
              <span className="font-display font-black text-slate-950 text-sm">α+</span>
            </div>
            <div>
              <h3 className="text-sm font-black text-white font-display">Alpha Plus VPN</h3>
              <p className="text-[10px] text-nordic-cyan font-mono font-bold">v4.18.2 Mobile</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User Account / Tier Card */}
        <div className="p-3.5 mx-3 mt-3 rounded-2xl bg-gradient-to-r from-indigo-950/80 to-slate-900 border border-indigo-500/30 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Crown className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-black text-indigo-300">Plan Status</span>
              <p className="text-xs font-bold text-white">Alpha Plus Unlimited</p>
            </div>
          </div>
          <span className="text-[9px] font-black bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/40">
            ACTIVE
          </span>
        </div>

        {/* Navigation Links Menu */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 no-scrollbar">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 px-2 pt-2">
            Legal & Privacy
          </p>

          {/* Terms of Service Link */}
          <button
            onClick={() => setIsTermsOpen(true)}
            className="w-full p-3 rounded-2xl bg-slate-900/60 hover:bg-slate-800/90 border border-slate-800/80 hover:border-nordic-blue/40 text-slate-200 hover:text-white flex items-center justify-between transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-nordic-blue/20 text-nordic-cyan flex items-center justify-center group-hover:scale-105 transition-transform">
                <FileText className="w-4 h-4" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-white">Terms of Service</h4>
                <p className="text-[10px] text-slate-400">User agreement & policies</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
          </button>

          {/* Privacy Policy Link */}
          <button
            onClick={() => setIsPrivacyOpen(true)}
            className="w-full p-3 rounded-2xl bg-slate-900/60 hover:bg-slate-800/90 border border-slate-800/80 hover:border-nordic-teal/40 text-slate-200 hover:text-white flex items-center justify-between transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-nordic-teal/20 text-nordic-teal flex items-center justify-center group-hover:scale-105 transition-transform">
                <Lock className="w-4 h-4" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-white">Privacy Policy</h4>
                <p className="text-[10px] text-slate-400">Zero-Logs & encryption details</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
          </button>

          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 px-2 pt-3">
            Quick Tools
          </p>

          {/* Speed Test Shortcut */}
          <button
            onClick={() => navigateTo('speedtest')}
            className="w-full p-3 rounded-2xl bg-slate-900/60 hover:bg-slate-800/90 border border-slate-800/80 hover:border-nordic-cyan/40 text-slate-200 hover:text-white flex items-center justify-between transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-800 text-nordic-cyan flex items-center justify-center">
                <Gauge className="w-4 h-4" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-white">Speed Test</h4>
                <p className="text-[10px] text-slate-400">Test tunnel bandwidth</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
          </button>

          {/* Diagnostic Logs Shortcut */}
          <button
            onClick={() => navigateTo('logs')}
            className="w-full p-3 rounded-2xl bg-slate-900/60 hover:bg-slate-800/90 border border-slate-800/80 hover:border-nordic-cyan/40 text-slate-200 hover:text-white flex items-center justify-between transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-800 text-nordic-teal flex items-center justify-center">
                <Terminal className="w-4 h-4" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-white">Connection Logs</h4>
                <p className="text-[10px] text-slate-400">Live cryptographic events</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
          </button>

          {/* Settings Shortcut */}
          <button
            onClick={() => navigateTo('settings')}
            className="w-full p-3 rounded-2xl bg-slate-900/60 hover:bg-slate-800/90 border border-slate-800/80 hover:border-nordic-cyan/40 text-slate-200 hover:text-white flex items-center justify-between transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center">
                <Settings className="w-4 h-4" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-white">Security & Protocols</h4>
                <p className="text-[10px] text-slate-400">Kill switch, DNS, and rules</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
          </button>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 text-center">
          <p className="text-[10px] text-slate-400 font-medium">
            Alpha Plus VPN • AES-256-GCM Encrypted
          </p>
          <p className="text-[9px] text-slate-600 font-mono mt-0.5">
            Pritunl & NordLynx Core Subsystem
          </p>
        </div>
      </div>

      {/* Modals */}
      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
      />
      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
    </div>
  );
};
