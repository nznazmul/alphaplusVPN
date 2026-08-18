import React, { useState } from 'react';
import { useVpn } from '../../context/VpnContext';
import { 
  ShieldCheck, 
  ShieldAlert, 
  ShieldX, 
  EyeOff, 
  Ban, 
  Database, 
  Search, 
  Lock, 
  Flame, 
  Sparkles,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';

interface BreachRecord {
  service: string;
  date: string;
  severity: 'high' | 'medium' | 'low';
  compromisedData: string[];
  description: string;
}

const SAMPLE_BREACHES: BreachRecord[] = [
  {
    service: 'Streaming Service Leak',
    date: 'Early 2026',
    severity: 'high',
    compromisedData: ['Passwords', 'Email Addresses'],
    description: 'An online database exposed user credentials.',
  },
  {
    service: 'Social Platform Hash Dump',
    date: 'Late 2025',
    severity: 'medium',
    compromisedData: ['Usernames', 'Phone Numbers'],
    description: 'Third-party API scrape compromised public records.',
  }
];

export const ThreatProtectionScreen: React.FC = () => {
  const { threatStats, toggleThreatProtection, goBack } = useVpn();
  const [scanEmail, setScanEmail] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanCompleted, setScanCompleted] = useState(false);
  const [foundBreaches, setFoundBreaches] = useState<BreachRecord[]>([]);

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanEmail.trim()) return;
    setIsScanning(true);
    setScanCompleted(false);

    setTimeout(() => {
      setIsScanning(false);
      setScanCompleted(true);
      setFoundBreaches(SAMPLE_BREACHES);
    }, 1000);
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
            <h2 className="text-base font-black text-white font-display">
              Ad & Threat Protection
            </h2>
            <p className="text-[10px] text-slate-400">
              Block ads, trackers, and malicious sites
            </p>
          </div>
        </div>
      </div>

      {/* Main Switch Card */}
      <div className="px-4 mb-4">
        <div className={`p-4 rounded-3xl border transition-all duration-500 relative overflow-hidden shadow-xl ${
          threatStats.enabled
            ? 'bg-gradient-to-br from-[#0c2a26] via-[#091a1d] to-[#07131a] border-nordic-teal/40'
            : 'bg-slate-900/90 border-slate-800'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                threatStats.enabled
                  ? 'bg-nordic-teal/20 text-nordic-teal border border-nordic-teal/40 shadow-neon-green'
                  : 'bg-slate-800 text-slate-500'
              }`}>
                {threatStats.enabled ? (
                  <ShieldCheck className="w-7 h-7" />
                ) : (
                  <ShieldX className="w-7 h-7" />
                )}
              </div>
              <div>
                <h3 className="text-sm font-black text-white font-display">
                  {threatStats.enabled ? 'Ad & Malware Blocker Active' : 'Blocker is Turned Off'}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  {threatStats.enabled
                    ? 'Filtering dangerous websites & popups'
                    : 'Turn on to stop ads and trackers'}
                </p>
              </div>
            </div>

            {/* Toggle Switch */}
            <button
              onClick={toggleThreatProtection}
              className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 focus:outline-none flex items-center cursor-pointer ${
                threatStats.enabled ? 'bg-nordic-teal justify-end' : 'bg-slate-700 justify-start'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-slate-950 shadow-md"></div>
            </button>
          </div>

          {/* 4 Simple Stats */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-800/80">
            {/* Ads Blocked */}
            <div className="bg-slate-950/70 p-2.5 rounded-2xl border border-slate-800/80">
              <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-semibold">
                <Ban className="w-3.5 h-3.5 text-nordic-cyan" />
                <span>Annoying Ads Blocked</span>
              </div>
              <p className="text-base font-black font-mono text-nordic-cyan mt-1">
                {threatStats.adsBlocked.toLocaleString()}
              </p>
            </div>

            {/* Trackers Blocked */}
            <div className="bg-slate-950/70 p-2.5 rounded-2xl border border-slate-800/80">
              <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-semibold">
                <EyeOff className="w-3.5 h-3.5 text-nordic-teal" />
                <span>Web Trackers Stopped</span>
              </div>
              <p className="text-base font-black font-mono text-nordic-teal mt-1">
                {threatStats.trackersBlocked.toLocaleString()}
              </p>
            </div>

            {/* Malicious URLs */}
            <div className="bg-slate-950/70 p-2.5 rounded-2xl border border-slate-800/80">
              <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-semibold">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                <span>Harmful Sites Blocked</span>
              </div>
              <p className="text-base font-black font-mono text-rose-400 mt-1">
                {threatStats.maliciousDomainsBlocked}
              </p>
            </div>

            {/* Data Saved */}
            <div className="bg-slate-950/70 p-2.5 rounded-2xl border border-slate-800/80">
              <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-semibold">
                <Database className="w-3.5 h-3.5 text-nordic-blue" />
                <span>Mobile Data Saved</span>
              </div>
              <p className="text-base font-black font-mono text-nordic-blue mt-1">
                {threatStats.dataSavedMb} MB
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Email Leak Checker Section */}
      <div className="px-4 mb-4">
        <div className="bg-slate-900/90 rounded-3xl p-4 border border-slate-800 shadow-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white font-display">
                Check If Your Email Is Leaked
              </h3>
              <p className="text-[11px] text-slate-400">
                Scan public breach records to protect your accounts
              </p>
            </div>
          </div>

          {/* Email Scanner Form */}
          <form onSubmit={handleScan} className="flex gap-2 mb-2">
            <input
              type="email"
              value={scanEmail}
              onChange={e => setScanEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono"
            />
            <button
              type="submit"
              disabled={isScanning || !scanEmail.trim()}
              className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 text-white font-black rounded-2xl text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
            >
              {isScanning ? (
                <span>Checking...</span>
              ) : (
                <>
                  <Search className="w-3.5 h-3.5" />
                  <span>Check</span>
                </>
              )}
            </button>
          </form>

          {/* Sample quick button */}
          {!scanCompleted && (
            <button
              type="button"
              onClick={() => setScanEmail('alex.sample@gmail.com')}
              className="text-[10px] text-amber-400 hover:underline flex items-center gap-1 mt-1"
            >
              <Sparkles className="w-2.5 h-2.5" /> Try with sample email: alex.sample@gmail.com
            </button>
          )}

          {/* Results */}
          {scanCompleted && (
            <div className="mt-3 space-y-2 animate-in fade-in duration-300">
              <div className="p-2.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs flex items-center justify-between">
                <span className="font-bold">
                  ⚠️ 2 Leaks Found for {scanEmail}
                </span>
                <span className="text-[10px] bg-amber-500/30 text-amber-200 px-2 py-0.5 rounded-full font-bold">
                  Change Passwords
                </span>
              </div>

              {foundBreaches.map((breach, idx) => (
                <div key={idx} className="bg-slate-950/90 p-3 rounded-2xl border border-slate-800 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <h5 className="font-bold text-white">{breach.service}</h5>
                    <span className="text-[10px] text-slate-400 font-mono">{breach.date}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 mb-2">{breach.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {breach.compromisedData.map((data, i) => (
                      <span key={i} className="text-[9px] bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full font-semibold">
                        {data}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
