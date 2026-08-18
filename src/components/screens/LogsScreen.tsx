import React, { useState } from 'react';
import { useVpn } from '../../context/VpnContext';
import { Terminal, Copy, Trash2, Check, Download, Shield, ArrowLeft } from 'lucide-react';

export const LogsScreen: React.FC = () => {
  const { connectionLogs, clearLogs, protocol, currentServer, goBack } = useVpn();
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    const text = connectionLogs.map(l => `[${l.timestamp}] [${l.level.toUpperCase()}] ${l.message}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'success':
        return 'text-emerald-400 font-bold';
      case 'warn':
        return 'text-amber-400';
      case 'error':
        return 'text-red-400 font-bold';
      case 'debug':
        return 'text-slate-500 font-mono';
      default:
        return 'text-nordic-cyan';
    }
  };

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
            <h2 className="text-base font-extrabold text-white font-display">
              Diagnostics & Logs
            </h2>
            <p className="text-[10px] text-slate-400">
              Real-time {protocol.toUpperCase()} / Pritunl events
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={copyToClipboard}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl border border-slate-700 transition-colors cursor-pointer"
            title="Copy Logs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={clearLogs}
            className="p-2 bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-xl border border-slate-700 transition-colors cursor-pointer"
            title="Clear Logs"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Terminal View */}
      <div className="px-4">
        <div className="bg-black/90 rounded-2xl p-3.5 border border-slate-800 font-mono text-[11px] h-[580px] overflow-y-auto shadow-inner no-scrollbar">
          <div className="pb-2 mb-2 border-b border-slate-800 flex items-center justify-between text-[10px] text-slate-500">
            <span>SESSION: {currentServer.id}</span>
            <span>CIPHER: ChaCha20-Poly1305</span>
          </div>

          <div className="space-y-1.5">
            {connectionLogs.map(log => (
              <div key={log.id} className="leading-relaxed flex items-start gap-2">
                <span className="text-slate-600 select-none flex-shrink-0">
                  {log.timestamp}
                </span>
                <span className={`flex-shrink-0 text-[10px] px-1 py-0.2 rounded uppercase ${
                  log.level === 'success' ? 'bg-emerald-500/20 text-emerald-300' :
                  log.level === 'warn' ? 'bg-amber-500/20 text-amber-300' :
                  log.level === 'error' ? 'bg-red-500/20 text-red-300' :
                  log.level === 'debug' ? 'bg-slate-800 text-slate-400' :
                  'bg-cyan-500/20 text-cyan-300'
                }`}>
                  {log.level}
                </span>
                <span className={getLevelColor(log.level)}>
                  {log.message}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
