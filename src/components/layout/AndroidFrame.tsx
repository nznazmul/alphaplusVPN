import React, { useState } from 'react';
import { AndroidStatusBar } from './AndroidStatusBar';
import { BottomNav } from './BottomNav';
import { useVpn } from '../../context/VpnContext';
import { 
  Smartphone, 
  Maximize2, 
  Minimize2, 
  ChevronDown, 
  Wifi, 
  KeyRound, 
  ShieldCheck, 
  ShieldAlert, 
  Power,
  RotateCcw,
  Sliders,
  Moon,
  Volume2,
  Bluetooth
} from 'lucide-react';

interface AndroidFrameProps {
  children: React.ReactNode;
}

export const AndroidFrame: React.FC<AndroidFrameProps> = ({ children }) => {
  const { status, currentServer, disconnectVpn, connectVpn, protocol, goBack, canGoBack } = useVpn();
  const [deviceModel, setDeviceModel] = useState<'pixel' | 'galaxy' | 'fullscreen'>('galaxy');
  const [showNotificationShade, setShowNotificationShade] = useState(false);

  const isConnected = status === 'connected';

  return (
    <div className="min-h-screen bg-[#030712] flex flex-col items-center justify-center p-0 sm:p-4 md:p-6 overflow-hidden">
      {/* Top Device Controls Header (Visible on Desktop / Tablet for easy demo) */}
      <header className="w-full max-w-lg mb-3 px-4 py-2 bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl flex items-center justify-between shadow-lg hidden sm:flex text-xs z-50">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-nordic-cyan animate-pulse"></div>
          <span className="font-bold text-slate-200 tracking-wide font-display">Alpha Plus VPN Mobile</span>
          <span className="bg-slate-800 text-nordic-teal text-[10px] px-2 py-0.5 rounded-md font-mono">
            {protocol.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800/80">
          <button
            onClick={() => setDeviceModel('galaxy')}
            className={`px-2.5 py-1 rounded-lg transition-all text-[11px] font-medium flex items-center gap-1 ${
              deviceModel === 'galaxy' ? 'bg-nordic-blue text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3 h-3" /> Galaxy S24
          </button>
          <button
            onClick={() => setDeviceModel('pixel')}
            className={`px-2.5 py-1 rounded-lg transition-all text-[11px] font-medium flex items-center gap-1 ${
              deviceModel === 'pixel' ? 'bg-nordic-blue text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3 h-3" /> Pixel 8
          </button>
          <button
            onClick={() => setDeviceModel('fullscreen')}
            className={`px-2.5 py-1 rounded-lg transition-all text-[11px] font-medium flex items-center gap-1 ${
              deviceModel === 'fullscreen' ? 'bg-nordic-blue text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Maximize2 className="w-3 h-3" /> Full
          </button>
        </div>
      </header>

      {/* Main Android Phone Bezel */}
      <div
        className={`relative w-full transition-all duration-300 flex flex-col bg-[#080E1E] overflow-hidden ${
          deviceModel === 'fullscreen'
            ? 'h-screen max-w-md rounded-none'
            : deviceModel === 'galaxy'
            ? 'h-[890px] max-w-[412px] rounded-[48px] shadow-[0_25px_60px_-15px_rgba(0,229,255,0.15)] ring-1 ring-slate-700/80 border-[8px] border-slate-900'
            : 'h-[860px] max-w-[395px] rounded-[44px] shadow-[0_25px_60px_-15px_rgba(58,134,255,0.2)] ring-1 ring-slate-700 border-[7px] border-slate-800'
        }`}
      >
        {/* Top Status Bar with swipe-down indicator */}
        <div 
          onClick={() => setShowNotificationShade(!showNotificationShade)}
          className="cursor-pointer group relative"
          title="Click or swipe down for Android Quick Settings"
        >
          <AndroidStatusBar />
          {/* Subtle swipe down cue */}
          <div className="absolute top-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800/80 px-2 py-0.5 rounded-full text-[9px] text-slate-300 flex items-center gap-0.5 pointer-events-none">
            <ChevronDown className="w-2.5 h-2.5 animate-bounce" /> Quick Panel
          </div>
        </div>

        {/* Android Quick Settings Notification Shade Overlay */}
        {showNotificationShade && (
          <div className="absolute inset-x-0 top-0 z-50 bg-[#070C1A]/95 backdrop-blur-2xl border-b border-slate-700/80 p-4 shadow-2xl animate-in slide-in-from-top duration-300">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-white">Quick Settings</span>
                <span className="text-[11px] text-slate-400">Android 14</span>
              </div>
              <button
                onClick={() => setShowNotificationShade(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <ChevronDown className="w-5 h-5 rotate-180" />
              </button>
            </div>

            {/* Quick Tiles */}
            <div className="grid grid-cols-4 gap-2 my-3">
              <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-nordic-cyan/20 text-nordic-cyan border border-nordic-cyan/30">
                <Wifi className="w-5 h-5" />
                <span className="text-[10px] font-semibold">Wi-Fi 6</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-nordic-blue/20 text-nordic-blue border border-nordic-blue/30">
                <Bluetooth className="w-5 h-5" />
                <span className="text-[10px] font-semibold">Bluetooth</span>
              </div>
              <div className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all ${
                isConnected 
                  ? 'bg-nordic-teal/20 text-nordic-teal border-nordic-teal/40' 
                  : 'bg-slate-800/60 text-slate-400 border-slate-700'
              }`}>
                <KeyRound className="w-5 h-5" />
                <span className="text-[10px] font-semibold">VPN</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-slate-800/60 text-slate-400 border border-slate-700">
                <Moon className="w-5 h-5" />
                <span className="text-[10px] font-semibold">Dark Mode</span>
              </div>
            </div>

            {/* VPN Active Notification Card */}
            <div className={`p-3 rounded-2xl border transition-all ${
              isConnected 
                ? 'bg-gradient-to-r from-slate-900 to-slate-800 border-nordic-teal/30 text-slate-200' 
                : 'bg-slate-900/90 border-slate-800 text-slate-400'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    isConnected ? 'bg-nordic-teal/20 text-nordic-teal' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {isConnected ? <ShieldCheck className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                      Alpha Plus VPN {isConnected ? 'Active' : 'Disconnected'}
                      {isConnected && <span className="text-[10px] font-normal text-nordic-teal">({currentServer.city})</span>}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {isConnected ? `Encrypted via ${protocol.toUpperCase()} • ${currentServer.name}` : 'Tap Quick Connect to secure your device'}
                    </p>
                  </div>
                </div>

                {isConnected ? (
                  <button
                    onClick={() => {
                      disconnectVpn();
                      setShowNotificationShade(false);
                    }}
                    className="px-2.5 py-1 bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30 rounded-lg text-[11px] font-semibold"
                  >
                    Disconnect
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      connectVpn();
                      setShowNotificationShade(false);
                    }}
                    className="px-2.5 py-1 bg-nordic-cyan/20 text-nordic-cyan hover:bg-nordic-cyan/30 border border-nordic-cyan/30 rounded-lg text-[11px] font-semibold"
                  >
                    Connect
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Screen Viewport Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden relative flex flex-col no-scrollbar">
          {children}
        </main>

        {/* Bottom Navigation */}
        <BottomNav />

        {/* Android Gesture Bar Navigation Pill (Tap to go back) */}
        <div 
          onClick={goBack}
          className="w-full py-2 bg-[#070D1B] flex items-center justify-center cursor-pointer group select-none hover:bg-slate-900 transition-colors"
          title="Tap to go back"
        >
          <div className="w-32 h-1 bg-slate-500/80 rounded-full group-hover:bg-nordic-cyan group-active:scale-95 transition-all"></div>
        </div>
      </div>
    </div>
  );
};
