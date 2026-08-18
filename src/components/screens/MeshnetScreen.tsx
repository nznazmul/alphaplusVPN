import React, { useState } from 'react';
import { useVpn } from '../../context/VpnContext';
import { MeshnetDevice } from '../../types/vpn';
import { 
  Share2, 
  Plus, 
  Smartphone, 
  Laptop, 
  Monitor, 
  Server, 
  ArrowRightLeft, 
  Send, 
  FileUp, 
  Check, 
  ShieldCheck,
  HardDrive,
  Info,
  ArrowLeft
} from 'lucide-react';

export const MeshnetScreen: React.FC = () => {
  const { meshnetDevices, addMeshnetDevice, toggleMeshnetRouting, goBack } = useVpn();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDevName, setNewDevName] = useState('');
  const [newDevOs, setNewDevOs] = useState<MeshnetDevice['os']>('windows');
  const [fileSendMsg, setFileSendMsg] = useState<string | null>(null);

  const getOsIcon = (os: MeshnetDevice['os']) => {
    switch (os) {
      case 'android':
      case 'ios':
        return <Smartphone className="w-4 h-4 text-emerald-400" />;
      case 'macos':
        return <Laptop className="w-4 h-4 text-nordic-cyan" />;
      case 'windows':
        return <Monitor className="w-4 h-4 text-nordic-blue" />;
      case 'linux':
        return <Server className="w-4 h-4 text-purple-400" />;
    }
  };

  const handleAddDevice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDevName.trim()) return;
    addMeshnetDevice(newDevName, newDevOs);
    setNewDevName('');
    setShowAddModal(false);
  };

  const handleSimulateFileTransfer = (dev: MeshnetDevice) => {
    setFileSendMsg(`Encrypted file transfer initiated with ${dev.name} (Direct Meshnet Tunnel)...`);
    setTimeout(() => {
      setFileSendMsg(`✅ File successfully transferred to ${dev.name} over WireGuard.`);
      setTimeout(() => setFileSendMsg(null), 3000);
    }, 1500);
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
              Meshnet Private Network
            </h2>
            <p className="text-[10px] text-slate-400">
              Encrypted peer-to-peer tunnels
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-3 py-1.5 bg-nordic-cyan/20 hover:bg-nordic-cyan/30 text-nordic-cyan border border-nordic-cyan/40 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Link Device</span>
        </button>
      </div>

      {/* Meshnet Info Banner */}
      <div className="px-4 mb-3">
        <div className="bg-gradient-to-r from-[#0c223a] via-[#0a1b2d] to-[#071320] p-3.5 rounded-2xl border border-nordic-blue/30 flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-nordic-blue/20 text-nordic-blue flex items-center justify-center flex-shrink-0 mt-0.5">
            <Share2 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">Private Device Mesh Active</h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Access files, route remote internet traffic, and collaborate securely without exposing ports.
            </p>
          </div>
        </div>
      </div>

      {/* Notification Toast */}
      {fileSendMsg && (
        <div className="px-4 mb-3">
          <div className="p-3 rounded-xl bg-nordic-teal/15 border border-nordic-teal/40 text-nordic-teal text-xs flex items-center gap-2 animate-in fade-in">
            <Check className="w-4 h-4 flex-shrink-0" />
            <span>{fileSendMsg}</span>
          </div>
        </div>
      )}

      {/* Device List */}
      <div className="px-4 space-y-2.5">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-display">
          Linked Devices ({meshnetDevices.length})
        </h4>

        {meshnetDevices.map(dev => (
          <div
            key={dev.id}
            className={`p-3.5 rounded-2xl border transition-all ${
              dev.isThisDevice
                ? 'bg-slate-900/90 border-slate-700 text-white'
                : 'bg-slate-900/60 border-slate-800 text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center">
                  {getOsIcon(dev.os)}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="text-xs font-bold text-white">{dev.name}</h5>
                    {dev.isThisDevice && (
                      <span className="text-[9px] bg-nordic-cyan/20 text-nordic-cyan px-1.5 py-0.5 rounded font-semibold">
                        This Phone
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-mono text-[10px] text-slate-400">{dev.ip}</span>
                    <span className="flex items-center gap-1 text-[10px] text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      Online
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              {!dev.isThisDevice && (
                <div className="flex items-center gap-1.5">
                  {/* File Transfer */}
                  <button
                    onClick={() => handleSimulateFileTransfer(dev)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-nordic-cyan transition-colors"
                    title="Send Encrypted File"
                  >
                    <FileUp className="w-3.5 h-3.5" />
                  </button>

                  {/* Route Traffic Toggle */}
                  <button
                    onClick={() => toggleMeshnetRouting(dev.id)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-all ${
                      dev.routingEnabled
                        ? 'bg-nordic-teal/20 text-nordic-teal border-nordic-teal/40'
                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                    }`}
                    title="Route all traffic through this peer"
                  >
                    {dev.routingEnabled ? 'Routing Active' : 'Route Traffic'}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Device Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0D1527] border border-slate-700 rounded-3xl p-5 shadow-2xl">
            <h3 className="text-sm font-bold text-white font-display mb-1">
              Link a New Meshnet Device
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Enter the device identifier to establish a direct WireGuard handshake.
            </p>

            <form onSubmit={handleAddDevice} className="space-y-3">
              <div>
                <label className="text-xs text-slate-300 font-medium">Device Name</label>
                <input
                  type="text"
                  value={newDevName}
                  onChange={e => setNewDevName(e.target.value)}
                  placeholder="e.g. Home Server, Work Laptop"
                  className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-nordic-cyan"
                />
              </div>

              <div>
                <label className="text-xs text-slate-300 font-medium">Operating System</label>
                <select
                  value={newDevOs}
                  onChange={e => setNewDevOs(e.target.value as any)}
                  className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-nordic-cyan"
                >
                  <option value="windows">Windows 11 / 10</option>
                  <option value="macos">macOS Sonoma / Sequoia</option>
                  <option value="linux">Linux / Ubuntu Server</option>
                  <option value="android">Android Phone / Tablet</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2 bg-slate-800 text-slate-300 font-semibold rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newDevName.trim()}
                  className="flex-1 py-2.5 bg-gradient-to-r from-nordic-blue to-nordic-cyan text-white font-extrabold rounded-xl text-xs disabled:opacity-50 shadow-md border border-nordic-cyan/40 cursor-pointer"
                >
                  Generate Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
