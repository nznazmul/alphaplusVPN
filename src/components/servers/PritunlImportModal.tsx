import React, { useState } from 'react';
import { PritunlParser } from '../../services/pritunlParser';
import { useVpn } from '../../context/VpnContext';
import { Shield, Upload, Link, Check, AlertCircle, Sparkles, X, FileCode } from 'lucide-react';

interface PritunlImportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PritunlImportModal: React.FC<PritunlImportModalProps> = ({ isOpen, onClose }) => {
  const { addCustomServer, connectVpn } = useVpn();
  const [activeMode, setActiveMode] = useState<'uri' | 'ovpn'>('uri');
  const [uriInput, setUriInput] = useState('');
  const [ovpnText, setOvpnText] = useState('');
  const [fileName, setFileName] = useState('custom-pritunl.ovpn');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleUriSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const result = PritunlParser.parsePritunlUri(uriInput);

    if (result.success && result.server) {
      addCustomServer(result.server);
      setSuccessMsg(`Successfully imported Pritunl node: ${result.server.name}`);
      setTimeout(() => {
        onClose();
        setSuccessMsg(null);
        setUriInput('');
      }, 1000);
    } else {
      setError(result.error || 'Failed to import Pritunl URI');
    }
  };

  const handleOvpnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const result = PritunlParser.parseOvpnFile(fileName, ovpnText);

    if (result.success && result.server) {
      addCustomServer(result.server);
      setSuccessMsg(`Successfully imported OpenVPN profile: ${result.server.name}`);
      setTimeout(() => {
        onClose();
        setSuccessMsg(null);
        setOvpnText('');
      }, 1000);
    } else {
      setError(result.error || 'Failed to import .ovpn file');
    }
  };

  // Sample presets for quick one-click testing
  const loadPritunlSample = () => {
    setUriInput('pritunl://DevOpsSec@vpn.company-cloud.net:1194/tok_94821a8f90c2');
  };

  const loadOvpnSample = () => {
    setFileName('london-pritunl-gateway.ovpn');
    setOvpnText(`client
dev tun
proto udp
remote 185.120.40.50 1194
resolv-retry infinite
nobind
persist-key
persist-tun
cipher AES-256-GCM
auth SHA256
<ca>
-----BEGIN CERTIFICATE-----
MIIB/zCCAaWgAwIBAgIUQZ...[Sample CA Certificate]...
-----END CERTIFICATE-----
</ca>`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0D1527] border border-slate-700/80 rounded-3xl p-5 shadow-2xl animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-display">
                Import Pritunl / Custom Profile
              </h3>
              <p className="text-[10px] text-slate-400">
                Pritunl OpenVPN & WireGuard Zero-Trust Integration
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="flex bg-slate-950 p-1 rounded-xl my-3 border border-slate-800">
          <button
            onClick={() => {
              setActiveMode('uri');
              setError(null);
            }}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              activeMode === 'uri' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Link className="w-3.5 h-3.5" /> Pritunl URI Link
          </button>
          <button
            onClick={() => {
              setActiveMode('ovpn');
              setError(null);
            }}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              activeMode === 'ovpn' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" /> OpenVPN / OVPN File
          </button>
        </div>

        {/* Form Body */}
        {activeMode === 'uri' ? (
          <form onSubmit={handleUriSubmit} className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-slate-300">Pritunl Profile URI</label>
                <button
                  type="button"
                  onClick={loadPritunlSample}
                  className="text-[10px] text-nordic-cyan hover:underline flex items-center gap-1"
                >
                  <Sparkles className="w-2.5 h-2.5" /> Use Sample URI
                </button>
              </div>
              <input
                type="text"
                value={uriInput}
                onChange={e => setUriInput(e.target.value)}
                placeholder="pritunl://user@vpn.server.com:1194/token"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 font-mono"
              />
            </div>

            {error && (
              <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 flex-shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={!uriInput.trim()}
              className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold rounded-xl text-xs shadow-lg transition-all"
            >
              Import Pritunl Profile
            </button>
          </form>
        ) : (
          <form onSubmit={handleOvpnSubmit} className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-slate-300">OpenVPN (.ovpn) Configuration</label>
                <button
                  type="button"
                  onClick={loadOvpnSample}
                  className="text-[10px] text-nordic-cyan hover:underline flex items-center gap-1"
                >
                  <Sparkles className="w-2.5 h-2.5" /> Use Sample .ovpn
                </button>
              </div>
              <textarea
                value={ovpnText}
                onChange={e => setOvpnText(e.target.value)}
                placeholder="Paste raw .ovpn configuration text here..."
                rows={5}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 font-mono resize-none"
              />
            </div>

            {error && (
              <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 flex-shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={!ovpnText.trim()}
              className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold rounded-xl text-xs shadow-lg transition-all"
            >
              Import OpenVPN Profile
            </button>
          </form>
        )}

        <div className="mt-3 pt-3 border-t border-slate-800/80 text-[10px] text-slate-500 text-center">
          Compatible with Pritunl v1.32+, OpenVPN 2.5+, and WireGuard Zero-Trust Profiles
        </div>
      </div>
    </div>
  );
};
