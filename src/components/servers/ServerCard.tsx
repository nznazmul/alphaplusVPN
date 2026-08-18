import React from 'react';
import { VpnServer } from '../../types/vpn';
import { useVpn } from '../../context/VpnContext';
import { Star, Zap, Check, Shield, Layers, Download, EyeOff, ShieldAlert } from 'lucide-react';

interface ServerCardProps {
  server: VpnServer;
}

export const ServerCard: React.FC<ServerCardProps> = ({ server }) => {
  const { currentServer, selectServer, toggleFavorite, status, connectVpn } = useVpn();

  const isCurrent = currentServer.id === server.id;
  const isConnected = isCurrent && status === 'connected';

  const getSpecialtyBadge = () => {
    switch (server.specialty) {
      case 'double-vpn':
        return (
          <span className="flex items-center gap-1 text-[9px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30 px-1.5 py-0.5 rounded-md">
            <Layers className="w-2.5 h-2.5" /> Double VPN
          </span>
        );
      case 'p2p':
        return (
          <span className="flex items-center gap-1 text-[9px] font-bold bg-blue-500/15 text-blue-400 border border-blue-500/30 px-1.5 py-0.5 rounded-md">
            <Download className="w-2.5 h-2.5" /> P2P Fast
          </span>
        );
      case 'onion':
        return (
          <span className="flex items-center gap-1 text-[9px] font-bold bg-purple-500/15 text-purple-400 border border-purple-500/30 px-1.5 py-0.5 rounded-md">
            <EyeOff className="w-2.5 h-2.5" /> Onion/Tor
          </span>
        );
      case 'obfuscated':
        return (
          <span className="flex items-center gap-1 text-[9px] font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30 px-1.5 py-0.5 rounded-md">
            <ShieldAlert className="w-2.5 h-2.5" /> Stealth
          </span>
        );
      case 'pritunl':
        return (
          <span className="flex items-center gap-1 text-[9px] font-bold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-1.5 py-0.5 rounded-md">
            <Shield className="w-2.5 h-2.5" /> Pritunl Zero-Trust
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div
      onClick={() => {
        selectServer(server);
        if (status !== 'connected') {
          connectVpn(server);
        }
      }}
      className={`w-full p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
        isConnected
          ? 'bg-gradient-to-r from-[#0d2a2d] to-[#071922] border-nordic-teal/50 shadow-[0_0_20px_rgba(0,245,212,0.15)]'
          : isCurrent
          ? 'bg-slate-900/90 border-nordic-cyan/40 text-white'
          : 'bg-slate-900/60 hover:bg-slate-800/80 border-slate-800 hover:border-slate-700 text-slate-300'
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl flex-shrink-0 drop-shadow-sm">{server.flag}</span>

        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <h4 className="text-xs font-bold text-white group-hover:text-nordic-cyan transition-colors">
              {server.city}, {server.country}
            </h4>
            {getSpecialtyBadge()}
          </div>

          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[11px] text-slate-400 truncate max-w-[140px] font-mono">
              {server.name}
            </span>
            {server.secondHop && (
              <span className="text-[10px] text-amber-400 font-medium">
                → {server.secondHop.flag} {server.secondHop.city}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right Side: Latency, Load, Favorite & Connect */}
      <div className="flex items-center gap-3">
        {/* Latency & Load Gauge */}
        <div className="text-right hidden xs:block">
          <div className="flex items-center justify-end gap-1">
            <span className={`text-[11px] font-mono font-bold ${
              server.latency < 25 ? 'text-emerald-400' : server.latency < 50 ? 'text-nordic-cyan' : 'text-amber-400'
            }`}>
              {server.latency} ms
            </span>
          </div>

          {/* Load indicator bar */}
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="w-12 h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  server.load < 40 ? 'bg-emerald-400' : server.load < 70 ? 'bg-amber-400' : 'bg-red-400'
                }`}
                style={{ width: `${server.load}%` }}
              ></div>
            </div>
            <span className="text-[9px] font-mono text-slate-500">{server.load}%</span>
          </div>
        </div>

        {/* Favorite Star */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(server.id);
          }}
          className="p-1 text-slate-500 hover:text-amber-400 transition-colors"
        >
          <Star
            className={`w-4 h-4 ${
              server.isFavorite ? 'text-amber-400 fill-amber-400' : 'text-slate-600'
            }`}
          />
        </button>

        {/* Status Indicator / Connect Button */}
        {isConnected ? (
          <div className="w-7 h-7 rounded-xl bg-nordic-teal/20 text-nordic-teal border border-nordic-teal/40 flex items-center justify-center">
            <Check className="w-4 h-4 stroke-[3]" />
          </div>
        ) : (
          <div className="w-7 h-7 rounded-xl bg-slate-800 group-hover:bg-nordic-cyan group-hover:text-slate-950 text-slate-400 flex items-center justify-center transition-all">
            <Zap className="w-3.5 h-3.5 fill-current" />
          </div>
        )}
      </div>
    </div>
  );
};
