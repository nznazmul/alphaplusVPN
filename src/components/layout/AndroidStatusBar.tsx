import React, { useState, useEffect } from 'react';
import { Wifi, BatteryMedium, KeyRound, ShieldCheck, ShieldAlert } from 'lucide-react';
import { useVpn } from '../../context/VpnContext';

export const AndroidStatusBar: React.FC = () => {
  const { status, protocol } = useVpn();
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const isConnected = status === 'connected';

  return (
    <div className="w-full px-5 pt-3 pb-1 flex items-center justify-between text-xs font-semibold text-slate-300 select-none z-50">
      {/* Left: Clock */}
      <div className="flex items-center gap-2">
        <span className="font-mono tracking-tight text-[13px] text-white font-bold">{time || '12:45'}</span>
        {isConnected && (
          <span className="flex items-center gap-1 text-[10px] bg-nordic-teal/15 text-nordic-teal px-1.5 py-0.5 rounded-full border border-nordic-teal/30">
            <KeyRound className="w-2.5 h-2.5" />
            <span>VPN</span>
          </span>
        )}
      </div>

      {/* Center: Camera Notch simulation placeholder */}
      <div className="w-4 h-4 rounded-full bg-black/90 border border-slate-800 shadow-inner flex items-center justify-center">
        <div className="w-1.5 h-1.5 rounded-full bg-slate-900 ring-1 ring-blue-900/40"></div>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-mono text-slate-400">5G</span>
        <Wifi className="w-3.5 h-3.5 text-slate-300" />
        <div className="flex items-center gap-1">
          <span className="text-[10px] font-mono text-slate-400">94%</span>
          <BatteryMedium className="w-4 h-4 text-emerald-400" />
        </div>
      </div>
    </div>
  );
};
