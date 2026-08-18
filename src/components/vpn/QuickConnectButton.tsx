import React from 'react';
import { Power, ShieldCheck, ShieldAlert, Pause, RefreshCw } from 'lucide-react';
import { useVpn } from '../../context/VpnContext';

export const QuickConnectButton: React.FC = () => {
  const { status, connectVpn, disconnectVpn, currentServer, connectionTime } = useVpn();

  const isConnected = status === 'connected';
  const isConnecting = status === 'connecting' || status === 'disconnecting';
  const isPaused = status === 'paused';

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const hrs = Math.floor(mins / 60);
    if (hrs > 0) {
      return `${hrs}:${(mins % 60).toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleToggle = () => {
    if (isConnected) {
      disconnectVpn();
    } else if (!isConnecting) {
      connectVpn();
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center my-6 select-none">
      {/* Outer Glow & Radar Animation Rings */}
      <div className="relative flex items-center justify-center w-56 h-56">
        {/* Animated Radar Rings when Connecting */}
        {isConnecting && (
          <>
            <div className="absolute inset-0 rounded-full border border-nordic-cyan/40 radar-ring-1"></div>
            <div className="absolute inset-0 rounded-full border border-nordic-cyan/30 radar-ring-2"></div>
            <div className="absolute inset-0 rounded-full border border-nordic-blue/20 radar-ring-3"></div>
          </>
        )}

        {/* Ambient Halo when Connected */}
        {isConnected && (
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-nordic-teal/20 via-nordic-cyan/20 to-nordic-blue/20 blur-2xl animate-pulse-glow"></div>
        )}

        {/* Outer Orbit Border Ring */}
        <div
          className={`absolute inset-2 rounded-full border transition-all duration-700 ${
            isConnected
              ? 'border-nordic-teal/50 shadow-neon-green'
              : isConnecting
              ? 'border-nordic-cyan/60 animate-spin-slow shadow-neon-cyan'
              : isPaused
              ? 'border-amber-500/50 shadow-[0_0_25px_rgba(245,158,11,0.4)]'
              : 'border-slate-700/60 shadow-[0_0_20px_rgba(30,41,59,0.5)]'
          }`}
        ></div>

        {/* Inner Circular Button */}
        <button
          onClick={handleToggle}
          disabled={isConnecting}
          className={`relative z-10 w-40 h-40 rounded-full flex flex-col items-center justify-center transition-all duration-300 transform active:scale-95 focus:outline-none ${
            isConnected
              ? 'bg-gradient-to-b from-[#0e272a] to-[#08181b] border-2 border-nordic-teal text-nordic-teal shadow-[inset_0_0_25px_rgba(0,245,212,0.3)]'
              : isConnecting
              ? 'bg-gradient-to-b from-[#0b243b] to-[#081424] border-2 border-nordic-cyan text-nordic-cyan shadow-[inset_0_0_25px_rgba(0,229,255,0.3)]'
              : isPaused
              ? 'bg-gradient-to-b from-[#2a1e0b] to-[#171005] border-2 border-amber-500 text-amber-400'
              : 'bg-gradient-to-b from-[#131d36] to-[#0a1122] border-2 border-slate-700 text-slate-300 hover:border-nordic-cyan/50 hover:text-white shadow-[inset_0_0_20px_rgba(0,0,0,0.6)]'
          }`}
        >
          {isConnecting ? (
            <RefreshCw className="w-12 h-12 animate-spin text-nordic-cyan" />
          ) : isConnected ? (
            <ShieldCheck className="w-12 h-12 text-nordic-teal animate-bounce-short" />
          ) : isPaused ? (
            <Pause className="w-12 h-12 text-amber-400" />
          ) : (
            <Power className="w-12 h-12 text-slate-300 hover:text-nordic-cyan transition-colors" />
          )}

          {/* Status Text Inside Button */}
          <span className="mt-2 text-xs font-extrabold tracking-wider uppercase font-display">
            {isConnecting
              ? 'Connecting...'
              : isConnected
              ? 'Connected'
              : isPaused
              ? 'Paused'
              : 'Quick Connect'}
          </span>

          {/* Live Timer if Connected */}
          {isConnected && (
            <span className="mt-0.5 font-mono text-[11px] text-nordic-teal/90 font-bold bg-nordic-teal/10 px-2 py-0.5 rounded-full border border-nordic-teal/20">
              {formatTimer(connectionTime)}
            </span>
          )}
        </button>
      </div>

      {/* Target Node Label */}
      <div className="text-center mt-2">
        <p className="text-xs text-slate-400">
          {isConnected ? 'Secured via' : 'Fastest Server:'}{' '}
          <span className="font-semibold text-slate-200">
            {currentServer.flag} {currentServer.city}, {currentServer.country}
          </span>
        </p>
      </div>
    </div>
  );
};
