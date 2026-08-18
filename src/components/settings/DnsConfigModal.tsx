import React, { useState } from 'react';
import { useVpn } from '../../context/VpnContext';
import { DnsConfig } from '../../types/vpn';
import { Shield, X, Check, Globe, ArrowLeft } from 'lucide-react';

interface DnsConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DnsConfigModal: React.FC<DnsConfigModalProps> = ({ isOpen, onClose }) => {
  const { dnsConfig, setDnsConfig } = useVpn();
  const [selectedMode, setSelectedMode] = useState<DnsConfig['mode']>(dnsConfig.mode);
  const [customIp, setCustomIp] = useState(dnsConfig.customIp || '1.1.1.1');

  if (!isOpen) return null;

  const dnsOptions = [
    {
      id: 'nordlynx',
      name: 'Alpha Plus Encrypted DNS (Default)',
      description: 'Ultra-fast private resolvers with built-in CyberSec & ad filtering',
      ip: '103.86.96.100',
    },
    {
      id: 'cloudflare',
      name: 'Cloudflare Privacy DNS',
      description: 'Fastest 1.1.1.1 DNS over HTTPS & TLS encryption',
      ip: '1.1.1.1 / 1.0.0.1',
    },
    {
      id: 'adguard',
      name: 'AdGuard Ad-Blocking DNS',
      description: 'System-wide ad, tracker, and phishing domain sinkhole',
      ip: '94.140.14.14',
    },
    {
      id: 'google',
      name: 'Google Public DNS',
      description: 'Reliable global Anycast resolution',
      ip: '8.8.8.8 / 8.8.4.4',
    },
    {
      id: 'custom',
      name: 'Custom DNS Server',
      description: 'Specify your own internal or enterprise DNS resolver',
      ip: 'User defined',
    },
  ];

  const handleSave = () => {
    setDnsConfig({
      mode: selectedMode,
      customIp: selectedMode === 'custom' ? customIp : undefined,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      {/* Modal Dialog with Fixed Header, Scrollable Body, and Sticky Visible Footer */}
      <div className="w-full max-w-md max-h-[90vh] sm:max-h-[85vh] bg-[#091122] border border-slate-700/90 rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex-shrink-0 px-4 py-3.5 border-b border-slate-800/90 flex items-center justify-between bg-slate-900/80">
          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              title="Go Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-xl bg-nordic-teal/20 text-nordic-teal flex items-center justify-center border border-nordic-teal/30">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white font-display">DNS Protection</h3>
              <p className="text-[10px] text-slate-400">Prevent leaks & customize resolvers</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Options List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 no-scrollbar">
          {dnsOptions.map(opt => {
            const isSelected = selectedMode === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => setSelectedMode(opt.id as any)}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'bg-nordic-teal/15 border-nordic-teal text-white shadow-md'
                    : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:bg-slate-900 hover:border-slate-700'
                }`}
              >
                <div className="pr-2">
                  <h4 className="text-xs font-bold text-white">{opt.name}</h4>
                  <p className="text-[10px] text-slate-300 mt-0.5 leading-relaxed">{opt.description}</p>
                  <span className="text-[9px] font-mono text-nordic-cyan font-bold inline-block mt-1 bg-slate-900 px-1.5 py-0.5 rounded">
                    {opt.ip}
                  </span>
                </div>

                <div
                  className={`w-6 h-6 rounded-full border flex-shrink-0 flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-nordic-teal border-nordic-teal text-slate-950 shadow-neon-green'
                      : 'border-slate-700 bg-slate-900'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
            );
          })}

          {/* Custom Input when Custom selected */}
          {selectedMode === 'custom' && (
            <div className="mt-2 p-3 bg-slate-950 rounded-2xl border border-slate-800 animate-in fade-in">
              <label className="text-xs text-slate-200 font-bold">Custom DNS IP Address</label>
              <input
                type="text"
                value={customIp}
                onChange={e => setCustomIp(e.target.value)}
                placeholder="e.g. 1.1.1.1 or 10.0.0.1"
                className="w-full mt-1.5 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-nordic-cyan font-mono"
              />
            </div>
          )}
        </div>

        {/* STICKY VISIBLE FOOTER (Always Visible On Every Mobile Screen) */}
        <div className="flex-shrink-0 p-4 border-t border-slate-800 bg-[#060C18] flex items-center justify-end gap-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
          <button
            onClick={onClose}
            className="flex-1 sm:flex-none px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold rounded-2xl text-xs transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 sm:flex-none px-6 py-2.5 bg-gradient-to-r from-nordic-teal via-[#00E5FF] to-nordic-blue text-slate-950 font-black rounded-2xl text-xs shadow-neon-green hover:brightness-110 border border-white/40 cursor-pointer text-center transition-all transform active:scale-95"
          >
            Apply DNS
          </button>
        </div>
      </div>
    </div>
  );
};
