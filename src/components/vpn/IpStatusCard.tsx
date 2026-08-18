import React, { useState } from 'react';
import { useVpn } from '../../context/VpnContext';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Globe, 
  Server, 
  ArrowRight, 
  Check, 
  Lock, 
  Eye, 
  EyeOff,
  Sparkles,
  Zap
} from 'lucide-react';

export const IpStatusCard: React.FC = () => {
  const { status, activeIp, userRealIp, currentServer, protocol, setActiveTab } = useVpn();

  const isConnected = status === 'connected';
  const isConnecting = status === 'connecting' || status === 'disconnecting';

  return (
    <div className="w-full px-4 mb-3">
      {/* Friendly Main Status Card */}
      <div
        className={`w-full rounded-3xl p-4 border transition-all duration-500 relative overflow-hidden shadow-xl ${
          isConnected
            ? 'bg-gradient-to-br from-[#0a2624] via-[#081b22] to-[#05111a] border-nordic-teal/40'
            : isConnecting
            ? 'bg-gradient-to-br from-[#0c1f38] via-[#091526] to-[#060e1c] border-nordic-cyan/40'
            : 'bg-gradient-to-br from-[#1c1822] via-[#141624] to-[#0b101d] border-amber-500/30'
        }`}
      >
        {/* Top Status Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-md ${
                isConnected
                  ? 'bg-nordic-teal/20 text-nordic-teal border border-nordic-teal/40'
                  : isConnecting
                  ? 'bg-nordic-cyan/20 text-nordic-cyan border border-nordic-cyan/40 animate-pulse'
                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
              }`}
            >
              {isConnected ? (
                <ShieldCheck className="w-6 h-6" />
              ) : isConnecting ? (
                <Zap className="w-6 h-6 animate-bounce" />
              ) : (
                <ShieldAlert className="w-6 h-6" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-white font-display tracking-tight">
                  {isConnected
                    ? 'Protected & Safe'
                    : isConnecting
                    ? 'Securing Connection...'
                    : 'Not Protected'}
                </h3>
                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase ${
                    isConnected
                      ? 'bg-nordic-teal/20 text-nordic-teal border border-nordic-teal/30'
                      : isConnecting
                      ? 'bg-nordic-cyan/20 text-nordic-cyan border border-nordic-cyan/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {isConnected ? 'ON' : isConnecting ? 'CONNECTING' : 'OFF'}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {isConnected
                  ? `Your real IP is hidden • Connected to ${currentServer.city}`
                  : isConnecting
                  ? `Encrypting traffic via ${protocol.toUpperCase()}...`
                  : 'Your internet traffic is visible to websites & hackers'}
              </p>
            </div>
          </div>
        </div>

        {/* Clear Location & IP Info */}
        <div className="grid grid-cols-2 gap-2 mt-3.5 pt-3 border-t border-slate-800/80">
          {/* Your IP */}
          <div className="bg-slate-950/70 p-2.5 rounded-2xl border border-slate-800/80">
            <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
              {isConnected ? <EyeOff className="w-3 h-3 text-nordic-teal" /> : <Eye className="w-3 h-3 text-amber-400" />}
              <span>{isConnected ? 'Hidden (Virtual IP)' : 'Your Real IP (Visible)'}</span>
            </span>
            <p className="font-mono text-xs font-bold text-white mt-1 truncate">
              {activeIp?.ip || 'Detecting...'}
            </p>
          </div>

          {/* Connected Location */}
          <div className="bg-slate-950/70 p-2.5 rounded-2xl border border-slate-800/80">
            <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
              <Globe className="w-3 h-3 text-nordic-cyan" />
              <span>{isConnected ? 'Virtual Location' : 'Your Actual Location'}</span>
            </span>
            <p className="text-xs font-bold text-white mt-1 truncate flex items-center gap-1">
              <span>{activeIp?.flag || '🌐'}</span>
              <span className="truncate">{activeIp?.city || 'Local Area'}, {activeIp?.country}</span>
            </p>
          </div>
        </div>

        {/* Selected Server Pill / Change Server Shortcut */}
        <div
          onClick={() => setActiveTab('servers')}
          className="mt-3 bg-slate-900/90 hover:bg-slate-800 p-2.5 rounded-2xl border border-slate-700/70 flex items-center justify-between cursor-pointer transition-all group"
        >
          <div className="flex items-center gap-2.5">
            <span className="text-xl">{currentServer.flag}</span>
            <div>
              <span className="text-xs font-bold text-white group-hover:text-nordic-cyan transition-colors">
                {currentServer.country} • {currentServer.city}
              </span>
              <span className="text-[10px] text-slate-400 ml-2 font-mono">
                {currentServer.latency}ms ping
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-nordic-cyan text-xs font-bold">
            <span>Change</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};
