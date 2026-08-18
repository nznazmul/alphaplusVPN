import React from 'react';
import { WorldMapView } from '../map/WorldMapView';
import { useVpn } from '../../context/VpnContext';
import { Globe, Layers, Zap, Shield, Search, ArrowRight } from 'lucide-react';

export const MapScreen: React.FC = () => {
  const { setActiveTab, servers } = useVpn();

  return (
    <div className="w-full h-full flex flex-col relative bg-[#050914]">
      {/* Interactive Map Viewport with Where-To-Where HUD */}
      <WorldMapView />

      {/* Quick Search & Explore Locations footer */}
      <div className="px-4 py-3 bg-[#080E1E] border-t border-slate-800 flex items-center justify-between z-20">
        <div>
          <h4 className="text-xs font-black text-white font-display">
            Explore 60+ Countries & Nodes
          </h4>
          <p className="text-[11px] text-slate-400">
            {servers.length} endpoints • Real-time latency ping
          </p>
        </div>

        <button
          onClick={() => setActiveTab('servers')}
          className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-nordic-cyan border border-slate-700 hover:border-nordic-cyan/40 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
        >
          <Search className="w-3.5 h-3.5" />
          <span>Server Explorer</span>
        </button>
      </div>
    </div>
  );
};
