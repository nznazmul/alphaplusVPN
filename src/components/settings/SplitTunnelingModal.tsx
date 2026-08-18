import React from 'react';
import { useVpn } from '../../context/VpnContext';
import { SplitTunnelApp } from '../../types/vpn';
import { Split, X, Check, Search, Shield, Smartphone, ArrowLeft } from 'lucide-react';

interface SplitTunnelingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SplitTunnelingModal: React.FC<SplitTunnelingModalProps> = ({ isOpen, onClose }) => {
  const { splitTunnelApps, toggleAppBypass } = useVpn();
  const [searchTerm, setSearchTerm] = React.useState('');

  if (!isOpen) return null;

  const filteredApps = splitTunnelApps.filter(app =>
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.packageName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const bypassedCount = splitTunnelApps.filter(a => a.bypassed).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-md max-h-[90vh] sm:max-h-[85vh] bg-[#091122] border border-slate-700/90 rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex-shrink-0 px-4 py-3.5 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              title="Go Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-xl bg-nordic-blue/20 text-nordic-blue flex items-center justify-center border border-nordic-blue/30">
              <Split className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white font-display">Split Tunneling</h3>
              <p className="text-[10px] text-slate-400">
                {bypassedCount} apps routed outside VPN tunnel
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search */}
        <div className="p-3 pb-1 flex-shrink-0">
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search installed applications..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-nordic-cyan"
          />
        </div>

        {/* Apps List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2 no-scrollbar">
          {filteredApps.map(app => (
            <div
              key={app.id}
              onClick={() => toggleAppBypass(app.id)}
              className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                app.bypassed
                  ? 'bg-amber-500/15 border-amber-500/50 text-amber-200 shadow-md'
                  : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl flex-shrink-0">{app.icon}</span>
                <div>
                  <h4 className="text-xs font-bold text-white">{app.name}</h4>
                  <p className="text-[10px] text-slate-400 font-mono">{app.packageName}</p>
                </div>
              </div>

              {/* Status Pill */}
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    app.bypassed
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {app.bypassed ? 'Bypassing' : 'Encrypted'}
                </span>
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                    app.bypassed
                      ? 'bg-amber-500 border-amber-400 text-slate-950'
                      : 'border-slate-700 bg-slate-900'
                  }`}
                >
                  {app.bypassed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sticky Footer */}
        <div className="flex-shrink-0 p-4 border-t border-slate-800 bg-[#060C18] flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-nordic-blue to-nordic-cyan text-white font-black rounded-2xl text-xs shadow-md border border-white/20 cursor-pointer"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};
