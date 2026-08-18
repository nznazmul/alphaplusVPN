import React, { useState, useMemo } from 'react';
import { useVpn } from '../../context/VpnContext';
import { ServerCard } from '../servers/ServerCard';
import { PritunlImportModal } from '../servers/PritunlImportModal';
import { 
  Search, 
  Upload, 
  Star, 
  Globe, 
  Zap,
  ShieldCheck,
  Sparkles,
  Server,
  ArrowLeft
} from 'lucide-react';

export const ServersScreen: React.FC = () => {
  const { servers, goBack } = useVpn();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'fastest' | 'favorites' | 'specialty'>('all');
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  const filteredServers = useMemo(() => {
    return servers
      .filter(srv => {
        // Search query filter
        const query = searchQuery.toLowerCase().trim();
        const matchSearch =
          !query ||
          srv.country.toLowerCase().includes(query) ||
          srv.city.toLowerCase().includes(query) ||
          srv.name.toLowerCase().includes(query) ||
          srv.ip.toLowerCase().includes(query);

        if (!matchSearch) return false;

        // Tab filter
        if (activeTab === 'fastest') return srv.latency <= 30;
        if (activeTab === 'favorites') return srv.isFavorite;
        if (activeTab === 'specialty') return srv.specialty !== 'standard' || srv.isPritunl;
        return true; // 'all'
      })
      .sort((a, b) => {
        if (activeTab === 'fastest') return a.latency - b.latency;
        return a.country.localeCompare(b.country);
      });
  }, [servers, searchQuery, activeTab]);

  return (
    <div className="w-full flex flex-col pb-8">
      {/* Friendly Header with Back Button */}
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
            <h2 className="text-base font-black text-white font-display">
              Choose a Location
            </h2>
            <p className="text-[10px] text-slate-400">
              {servers.length} global nodes • 1-tap connect
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsImportModalOpen(true)}
          className="px-3 py-1.5 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/40 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Import</span>
        </button>
      </div>

      {/* Instant Search Bar */}
      <div className="px-4 mb-3">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search any country or city..."
            className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-nordic-cyan transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-xs text-slate-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Simple 4 Filter Tabs */}
      <div className="px-4 mb-3">
        <div className="grid grid-cols-4 gap-1.5 bg-slate-950 p-1 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveTab('all')}
            className={`py-1.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${
              activeTab === 'all'
                ? 'bg-nordic-blue text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>All</span>
          </button>

          <button
            onClick={() => setActiveTab('fastest')}
            className={`py-1.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${
              activeTab === 'fastest'
                ? 'bg-nordic-teal text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Fastest</span>
          </button>

          <button
            onClick={() => setActiveTab('favorites')}
            className={`py-1.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${
              activeTab === 'favorites'
                ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            <span>Saved</span>
          </button>

          <button
            onClick={() => setActiveTab('specialty')}
            className={`py-1.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${
              activeTab === 'specialty'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Special</span>
          </button>
        </div>
      </div>

      {/* Clean Server List */}
      <div className="px-4 space-y-2">
        {filteredServers.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/40 rounded-2xl border border-slate-800">
            <Globe className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-300">No locations found</p>
            <p className="text-xs text-slate-500 mt-1">Try searching for a different country</p>
          </div>
        ) : (
          filteredServers.map(server => (
            <ServerCard key={server.id} server={server} />
          ))
        )}
      </div>

      {/* Pritunl Profile Importer Modal */}
      <PritunlImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
      />
    </div>
  );
};
