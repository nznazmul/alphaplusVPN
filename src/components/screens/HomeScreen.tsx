import React, { useState } from 'react';
import { QuickConnectButton } from '../vpn/QuickConnectButton';
import { IpStatusCard } from '../vpn/IpStatusCard';
import { TrafficGraph } from '../vpn/TrafficGraph';
import { WorldMapView } from '../map/WorldMapView';
import { LeftSidebar } from '../layout/LeftSidebar';
import { useVpn } from '../../context/VpnContext';
import { 
  Pause, 
  Play, 
  Zap, 
  Activity, 
  ShieldCheck, 
  Star, 
  ChevronRight, 
  SlidersHorizontal,
  FileText,
  Gauge,
  Globe,
  Menu,
  RotateCcw,
  Power,
  Layers,
  ChevronDown
} from 'lucide-react';

export const HomeScreen: React.FC = () => {
  const { 
    status, 
    pauseVpn, 
    resumeVpn, 
    disconnectVpn,
    connectVpn,
    currentServer, 
    userRealIp,
    servers, 
    selectServer, 
    setActiveTab, 
    threatStats,
    connectionTime,
    protocol
  } = useVpn();

  const [isLeftSidebarOpen, setIsLeftSidebarOpen] = useState(false);
  const [showPauseMenu, setShowPauseMenu] = useState(false);
  const [viewMode, setViewMode] = useState<'auto' | 'map' | 'dashboard'>('auto');

  const isConnected = status === 'connected';
  const isConnecting = status === 'connecting' || status === 'disconnecting';
  const isPaused = status === 'paused';

  // When connecting or connected, World Map is shown prominently on Home!
  const showMapOnHome = viewMode === 'map' || (viewMode === 'auto' && (isConnected || isConnecting));

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const hrs = Math.floor(mins / 60);
    if (hrs > 0) {
      return `${hrs}:${(mins % 60).toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Get favorite and top popular servers
  const popularServers = servers.filter(s => s.isFavorite || s.latency < 25).slice(0, 6);

  return (
    <div className="w-full flex flex-col pb-8 relative">
      {/* Top Header with Left Sidebar Menu Button */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          {/* Left-Side Menu Drawer Button (Terms, Privacy, Settings) */}
          <button
            onClick={() => setIsLeftSidebarOpen(true)}
            className="p-2 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-nordic-cyan flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
            title="Open Menu (Terms, Privacy & Settings)"
          >
            <Menu className="w-4 h-4 text-nordic-cyan" />
            <span className="text-[11px] font-bold text-slate-200 hidden xs:inline">Menu</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-nordic-cyan via-[#00B4D8] to-nordic-blue flex items-center justify-center shadow-neon-cyan border border-white/20">
              <span className="font-display font-black text-slate-950 text-sm tracking-tight">α+</span>
            </div>
            <div>
              <h1 className="text-sm font-black text-white tracking-tight font-display">
                Alpha Plus VPN
              </h1>
              <p className="text-[9px] text-nordic-cyan font-mono tracking-wider font-bold">
                NORDLYNX & PRITUNL
              </p>
            </div>
          </div>
        </div>

        {/* View Mode Toggle: Dashboard vs Live Map */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-2xl border border-slate-800">
          <button
            onClick={() => setViewMode(viewMode === 'map' ? 'dashboard' : 'map')}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
              showMapOnHome
                ? 'bg-nordic-teal text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-3 h-3" />
            <span>{showMapOnHome ? 'Map View' : 'Show Map'}</span>
          </button>
        </div>
      </div>

      {/* WHEN CONNECTED OR CONNECTING: SHOW WORLD MAP ON HOME PAGE */}
      {showMapOnHome ? (
        <div className="w-full flex flex-col animate-in fade-in duration-300">
          {/* Quick Status Control Bar at top of Map */}
          <div className="px-4 mb-2">
            <div className="bg-slate-900/95 backdrop-blur-md rounded-2xl p-3 border border-nordic-teal/40 flex items-center justify-between shadow-lg">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{currentServer.flag}</span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-nordic-teal animate-pulse"></span>
                    <h3 className="text-xs font-black text-white">
                      Connected to {currentServer.city}, {currentServer.country}
                    </h3>
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                    Time: <strong className="text-nordic-teal">{formatTimer(connectionTime)}</strong> • {currentServer.latency}ms
                  </p>
                </div>
              </div>

              {/* Quick Disconnect / Pause Action */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setShowPauseMenu(!showPauseMenu)}
                  className="p-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-xl border border-slate-700 transition-colors cursor-pointer"
                  title="Pause VPN"
                >
                  <Pause className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={disconnectVpn}
                  className="px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded-xl text-xs font-black transition-all shadow cursor-pointer active:scale-95"
                >
                  Disconnect
                </button>
              </div>
            </div>

            {/* Pause popup */}
            {showPauseMenu && isConnected && (
              <div className="mt-2 p-3 bg-slate-900 border border-slate-700 rounded-2xl shadow-xl flex items-center justify-between text-xs animate-in slide-in-from-top duration-200">
                <span className="font-bold text-slate-200">Pause for:</span>
                <div className="flex gap-1.5">
                  <button onClick={() => { pauseVpn(5); setShowPauseMenu(false); }} className="px-2 py-1 rounded-lg bg-slate-800 text-slate-200 text-[11px] font-bold border border-slate-700 hover:bg-amber-500/20 hover:text-amber-300 cursor-pointer">5m</button>
                  <button onClick={() => { pauseVpn(15); setShowPauseMenu(false); }} className="px-2 py-1 rounded-lg bg-slate-800 text-slate-200 text-[11px] font-bold border border-slate-700 hover:bg-amber-500/20 hover:text-amber-300 cursor-pointer">15m</button>
                  <button onClick={() => { pauseVpn(60); setShowPauseMenu(false); }} className="px-2 py-1 rounded-lg bg-slate-800 text-slate-200 text-[11px] font-bold border border-slate-700 hover:bg-amber-500/20 hover:text-amber-300 cursor-pointer">1h</button>
                </div>
              </div>
            )}
          </div>

          {/* THE LIVE INTERACTIVE WORLD MAP WITH WHERE-TO-WHERE BEZIER ARC */}
          <div className="w-full">
            <WorldMapView />
          </div>

          {/* Live Speed & Network Graph on Home below map */}
          <div className="mt-3">
            <TrafficGraph />
          </div>
        </div>
      ) : (
        /* WHEN DISCONNECTED (OR IN DASHBOARD MODE) */
        <div className="w-full flex flex-col animate-in fade-in duration-300">
          {/* Friendly Security Status Card */}
          <IpStatusCard />

          {/* Main Hero Quick Connect Button */}
          <QuickConnectButton />

          {/* 3 Quick Action Controls */}
          <div className="px-4 mb-4">
            <div className="grid grid-cols-3 gap-2">
              {/* Pick Server */}
              <button
                onClick={() => setActiveTab('servers')}
                className="p-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 flex flex-col items-center justify-center gap-1 text-slate-200 hover:text-white transition-all cursor-pointer shadow-md"
              >
                <SlidersHorizontal className="w-4 h-4 text-nordic-cyan" />
                <span className="text-[11px] font-bold">Pick Server</span>
              </button>

              {/* View World Map */}
              <button
                onClick={() => setViewMode('map')}
                className="p-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 flex flex-col items-center justify-center gap-1 text-slate-200 hover:text-white transition-all cursor-pointer shadow-md"
              >
                <Globe className="w-4 h-4 text-nordic-teal" />
                <span className="text-[11px] font-bold">Live Map</span>
              </button>

              {/* Speed Test */}
              <button
                onClick={() => setActiveTab('speedtest')}
                className="p-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 flex flex-col items-center justify-center gap-1 text-slate-200 hover:text-white transition-all cursor-pointer shadow-md"
              >
                <Gauge className="w-4 h-4 text-nordic-blue" />
                <span className="text-[11px] font-bold">Speed Test</span>
              </button>
            </div>
          </div>

          {/* Popular Fast Countries Quick Carousel */}
          <div className="px-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-black text-slate-200 font-display flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                Popular Countries
              </h4>
              <button
                onClick={() => setActiveTab('servers')}
                className="text-[11px] font-bold text-nordic-cyan hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                <span>Browse all 60+</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {popularServers.map(srv => {
                const isSelected = currentServer.id === srv.id;
                return (
                  <button
                    key={srv.id}
                    onClick={() => {
                      selectServer(srv);
                      connectVpn(srv);
                    }}
                    className={`flex-shrink-0 px-3.5 py-2.5 rounded-2xl border transition-all flex items-center gap-2.5 cursor-pointer ${
                      isSelected
                        ? 'bg-nordic-blue/25 border-nordic-cyan text-white shadow-neon-blue'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <span className="text-2xl">{srv.flag}</span>
                    <div className="text-left">
                      <p className="text-xs font-bold text-white truncate max-w-[90px]">{srv.city}</p>
                      <p className="text-[10px] text-slate-400 font-mono font-medium">{srv.latency}ms</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Bandwidth Traffic Graph */}
          <TrafficGraph />
        </div>
      )}

      {/* Left Sidebar Menu (Terms of Service, Privacy Policy, Tools) */}
      <LeftSidebar
        isOpen={isLeftSidebarOpen}
        onClose={() => setIsLeftSidebarOpen(false)}
      />
    </div>
  );
};
