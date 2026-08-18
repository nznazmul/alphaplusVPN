import React, { useState } from 'react';
import { useVpn } from '../../context/VpnContext';
import { VpnProtocol } from '../../types/vpn';
import { SplitTunnelingModal } from '../settings/SplitTunnelingModal';
import { DnsConfigModal } from '../settings/DnsConfigModal';
import { 
  ShieldCheck, 
  Cpu, 
  Split, 
  Globe, 
  Wifi, 
  Lock, 
  ChevronRight, 
  Crown, 
  CheckCircle2,
  Terminal,
  Zap,
  Info,
  ArrowLeft
} from 'lucide-react';

export const SettingsScreen: React.FC = () => {
  const {
    protocol,
    setProtocol,
    killSwitchEnabled,
    toggleKillSwitch,
    autoConnectEnabled,
    toggleAutoConnect,
    dnsConfig,
    splitTunnelApps,
    setActiveTab,
    goBack,
  } = useVpn();

  const [isSplitModalOpen, setIsSplitModalOpen] = useState(false);
  const [isDnsModalOpen, setIsDnsModalOpen] = useState(false);

  const protocols: { id: VpnProtocol; name: string; tag: string; desc: string }[] = [
    { id: 'nordlynx', name: 'NordLynx (WireGuard)', tag: 'Fastest', desc: 'Recommended for super fast streaming, browsing & gaming' },
    { id: 'openvpn-udp', name: 'OpenVPN (UDP)', tag: 'Balanced', desc: 'Standard reliable high-speed protocol' },
    { id: 'openvpn-tcp', name: 'OpenVPN (TCP)', tag: 'Strict Networks', desc: 'Best for bypassing restrictive school or office firewalls' },
    { id: 'stealth', name: 'Stealth Obfuscation', tag: 'Censorship Bypass', desc: 'Hides VPN usage on restricted international networks' },
  ];

  const bypassedCount = splitTunnelApps.filter(a => a.bypassed).length;

  return (
    <div className="w-full flex flex-col pb-8">
      {/* Header with Back Button */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            onClick={goBack}
            className="p-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Go Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-base font-black text-white font-display">Settings & Security</h2>
            <p className="text-[10px] text-slate-400">Easy controls for your connection and privacy</p>
          </div>
        </div>
      </div>

      {/* Account / Subscription Card */}
      <div className="px-4 mb-4">
        <div className="bg-gradient-to-r from-[#172554] via-[#1e1b4b] to-[#0f172a] p-4 rounded-3xl border border-indigo-500/30 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
                <Crown className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-black text-white font-display">Alpha Plus VPN Unlimited</h3>
                  <span className="text-[9px] bg-emerald-500/20 text-emerald-300 font-extrabold px-1.5 py-0.2 rounded border border-emerald-500/30">
                    ACTIVE
                  </span>
                </div>
                <p className="text-[11px] text-indigo-200/80 mt-0.5">
                  Unlimited high-speed bandwidth across all 60+ countries
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Protocol Selector Section */}
      <div className="px-4 mb-4">
        <h4 className="text-xs font-black text-slate-200 uppercase tracking-wider font-display mb-2 flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-nordic-cyan" />
          VPN Protocol
        </h4>

        <div className="space-y-2">
          {protocols.map(p => {
            const isSelected = protocol === p.id;
            return (
              <div
                key={p.id}
                onClick={() => setProtocol(p.id)}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'bg-nordic-blue/20 border-nordic-cyan text-white shadow-neon-blue'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-800/60'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="text-xs font-bold text-white">{p.name}</h5>
                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold ${
                      isSelected ? 'bg-nordic-cyan/20 text-nordic-cyan' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {p.tag}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-300 mt-0.5">{p.desc}</p>
                </div>

                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                    isSelected ? 'bg-nordic-cyan border-nordic-cyan text-slate-950' : 'border-slate-700'
                  }`}
                >
                  {isSelected && <CheckCircle2 className="w-4 h-4 fill-current text-slate-950" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Security Switches */}
      <div className="px-4 mb-4 space-y-2.5">
        <h4 className="text-xs font-black text-slate-200 uppercase tracking-wider font-display mb-2 flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-nordic-teal" />
          Privacy Controls
        </h4>

        {/* Kill Switch */}
        <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              killSwitchEnabled ? 'bg-nordic-teal/20 text-nordic-teal' : 'bg-slate-800 text-slate-400'
            }`}>
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white">Emergency Kill Switch</h5>
              <p className="text-[10px] text-slate-300">
                Instantly stop internet if VPN disconnects unexpectedly
              </p>
            </div>
          </div>

          <button
            onClick={toggleKillSwitch}
            className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 flex items-center cursor-pointer ${
              killSwitchEnabled ? 'bg-nordic-teal justify-end' : 'bg-slate-700 justify-start'
            }`}
          >
            <div className="w-5 h-5 rounded-full bg-slate-950 shadow-md"></div>
          </button>
        </div>

        {/* Auto Connect */}
        <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              autoConnectEnabled ? 'bg-nordic-cyan/20 text-nordic-cyan' : 'bg-slate-800 text-slate-400'
            }`}>
              <Wifi className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white">Auto-Connect on Wi-Fi</h5>
              <p className="text-[10px] text-slate-300">
                Automatically turn on VPN when connecting to public networks
              </p>
            </div>
          </div>

          <button
            onClick={toggleAutoConnect}
            className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 flex items-center cursor-pointer ${
              autoConnectEnabled ? 'bg-nordic-cyan justify-end' : 'bg-slate-700 justify-start'
            }`}
          >
            <div className="w-5 h-5 rounded-full bg-slate-950 shadow-md"></div>
          </button>
        </div>

        {/* Split Tunneling */}
        <div
          onClick={() => setIsSplitModalOpen(true)}
          className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all cursor-pointer flex items-center justify-between group shadow-md"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-800 text-slate-300 group-hover:text-nordic-cyan flex items-center justify-center transition-colors">
              <Split className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white">Bypass VPN (Split Tunneling)</h5>
              <p className="text-[10px] text-slate-300">
                {bypassedCount > 0 ? `${bypassedCount} apps bypass VPN` : 'Choose which apps use regular internet (e.g. Banking)'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white" />
        </div>

        {/* Custom DNS */}
        <div
          onClick={() => setIsDnsModalOpen(true)}
          className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all cursor-pointer flex items-center justify-between group shadow-md"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-800 text-slate-300 group-hover:text-nordic-teal flex items-center justify-center transition-colors">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white">DNS Protection</h5>
              <p className="text-[10px] text-slate-300">
                Resolver: {dnsConfig.mode === 'nordlynx' ? 'A+ CyberSec Resolver (Default)' : dnsConfig.mode.toUpperCase()}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white" />
        </div>

        {/* Diagnostic Logs */}
        <div
          onClick={() => setActiveTab('logs')}
          className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all cursor-pointer flex items-center justify-between group shadow-md"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-800 text-slate-300 group-hover:text-nordic-cyan flex items-center justify-center transition-colors">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white">Connection Logs & Diagnostics</h5>
              <p className="text-[10px] text-slate-300">
                View technical handshake events and tunnel status
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white" />
        </div>
      </div>

      {/* Modals */}
      <SplitTunnelingModal
        isOpen={isSplitModalOpen}
        onClose={() => setIsSplitModalOpen(false)}
      />
      <DnsConfigModal
        isOpen={isDnsModalOpen}
        onClose={() => setIsDnsModalOpen(false)}
      />
    </div>
  );
};
