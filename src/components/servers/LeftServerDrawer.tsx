import React, { useState, useMemo } from 'react';
import { useVpn } from '../../context/VpnContext';
import { ServerCard } from './ServerCard';
import { PritunlImportModal } from './PritunlImportModal';
import { 
  X, 
  Search, 
  Globe, 
  Zap, 
  Star, 
  ShieldCheck, 
  Upload, 
  ChevronRight,
  Server
} from 'lucide-react';

interface LeftServerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LeftServerDrawer: React.FC<LeftServerDrawerProps> = ({ isOpen, onClose }) => {
  const { servers, selectServer, connectVpn, currentServer, status } = useVpn();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'fastest' | 'favorites' | 'specialty'>('all');
  const [isImportOpen, setIsImportOpen] = useState(false);

  const filteredServers = useMemo(() => {
    return servers
      .filter(srv => {
        const query = searchQuery.toLowerCase().trim();
        const matchSearch =
          !query ||
          srv.country.toLowerCase().includes(query) ||
          srv.city.toLowerCase().includes(query) ||
          srv.name.toLowerCase().includes(query) ||
          srv.ip.toLowerCase().includes(query);

        if (!matchSearch) return false;

        if (activeTab === 'fastest') return srv.latency <= 30;
        if (activeTab === 'favorites') return srv.isFavorite;
        if (activeTab === 'specialty') return srv.specialty !== 'standard' || srv.isPritunl;
        return true;
      })
      .sort((a, b) => {
        if (activeTab === 'fastest') return a.latency - b.latency;
        return a.country.localeCompare(b.country);
      });
  }, [servers, searchQuery, activeTab]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity animate-in fade-in"
      />

      {/* Left Drawer Container */}
      <div className="absolute inset-y-0 left-0 max-w-[85%] w-[340px] bg-[#070D1C] border-r border-slate-700/80 shadow-[10px_0_35px_rgba(0,0,0,0.7)] flex flex-col z-50 animate-in slide-in-from-left duration-300">
        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-nordic-blue/20 text-nordic-cyan border border-nordic-blue/30 flex items-center justify-center">
              <Server className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white font-display">All VPN Servers</h3>
              <p className="text-[10px] text-slate-400 font-mono">{servers.length} global locations</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search */}
        <div className="p-3 pb-2">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search country or city..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-nordic-cyan"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 text-xs text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Categories Bar */}
        <div className="px-3 pb-2">
          <div className="grid grid-cols-4 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px]">
            <button
              onClick={() => setActiveTab('all')}
              className={`py-1 rounded-lg font-bold transition-all text-center ${
                activeTab === 'all' ? 'bg-nordic-blue text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveTab('fastest')}
              className={`py-1 rounded-lg font-bold transition-all text-center ${
                activeTab === 'fastest' ? 'bg-nordic-teal text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Fastest
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`py-1 rounded-lg font-bold transition-all text-center ${
                activeTab === 'favorites' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Saved
            </button>
            <button
              onClick={() => setActiveTab('specialty')}
              className={`py-1 rounded-lg font-bold transition-all text-center ${
                activeTab === 'specialty' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Special
            </button>
          </div>
        </div>

        {/* Server List */}
        <div className="flex-1 overflow-y-auto px-3 space-y-1.5 no-scrollbar">
          {filteredServers.map(server => (
            <div
              key={server.id}
              onClick={() => {
                selectServer(server);
                connectVpn(server);
                onClose();
              }}
            >
              <ServerCard server={server} />
            </div>
          ))}
        </div>

        {/* Import Pritunl Footer Button */}
        <div className="p-3 border-t border-slate-800 bg-slate-950">
          <button
            onClick={() => setIsImportOpen(true)}
            className="w-full py-2 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/40 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import Custom Pritunl Profile</span>
          </button>
        </div>
      </div>

      <PritunlImportModal
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
      />
    </div>
  );
};
