import React, { useState } from 'react';
import { useVpn } from '../../context/VpnContext';
import { SpeedTestResult } from '../../types/vpn';
import { 
  Gauge, 
  Play, 
  RotateCcw, 
  ArrowDown, 
  ArrowUp, 
  Activity, 
  Zap, 
  CheckCircle2, 
  History, 
  Server,
  Sparkles,
  ShieldCheck,
  Wifi,
  ArrowLeft
} from 'lucide-react';

export const SpeedTestScreen: React.FC = () => {
  const { currentServer, protocol, speedTestHistory, addSpeedTestResult, status, goBack } = useVpn();
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'ping' | 'download' | 'upload' | 'complete'>('idle');
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [testResult, setTestResult] = useState<SpeedTestResult | null>(null);

  const [livePing, setLivePing] = useState(0);
  const [liveJitter, setLiveJitter] = useState(0);
  const [liveDownload, setLiveDownload] = useState(0);
  const [liveUpload, setLiveUpload] = useState(0);

  const isConnected = status === 'connected';

  const runTest = async () => {
    setIsRunning(true);
    setTestResult(null);
    setCurrentSpeed(0);

    // Phase 1: Ping & Jitter
    setPhase('ping');
    for (let i = 0; i < 6; i++) {
      await new Promise(r => setTimeout(r, 150));
      setLivePing(Math.floor(currentServer.latency + (Math.random() - 0.5) * 4));
      setLiveJitter(Math.floor(1 + Math.random() * 3));
    }

    // Phase 2: Download Speed (Ramp up to 280 - 480 Mbps)
    setPhase('download');
    const targetDownload = Math.floor(290 + Math.random() * 190);
    for (let s = 15; s <= targetDownload; s += Math.floor(Math.random() * 32 + 18)) {
      await new Promise(r => setTimeout(r, 70));
      const val = Math.min(s, targetDownload);
      setCurrentSpeed(val);
      setLiveDownload(val);
    }

    // Phase 3: Upload Speed (Ramp up to 95 - 185 Mbps)
    setPhase('upload');
    const targetUpload = Math.floor(95 + Math.random() * 85);
    for (let s = 10; s <= targetUpload; s += Math.floor(Math.random() * 22 + 12)) {
      await new Promise(r => setTimeout(r, 70));
      const val = Math.min(s, targetUpload);
      setCurrentSpeed(val);
      setLiveUpload(val);
    }

    // Phase 4: Complete
    setPhase('complete');
    setIsRunning(false);

    const finalResult: SpeedTestResult = {
      id: `speed-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      downloadMbps: liveDownload || targetDownload,
      uploadMbps: liveUpload || targetUpload,
      pingMs: livePing || currentServer.latency,
      jitterMs: liveJitter || 2,
      server: `${currentServer.city}, ${currentServer.country}`,
    };

    setTestResult(finalResult);
    addSpeedTestResult(finalResult);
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
            <h2 className="text-base font-extrabold text-white font-display flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-nordic-cyan" />
              Network Speed Test
            </h2>
            <p className="text-[10px] text-slate-400">
              Throughput & latency over {protocol.toUpperCase()}
            </p>
          </div>
        </div>

        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
          isConnected 
            ? 'bg-nordic-teal/20 text-nordic-teal border-nordic-teal/40' 
            : 'bg-amber-500/20 text-amber-400 border-amber-500/40'
        }`}>
          {isConnected ? 'ENCRYPTED' : 'DIRECT'}
        </span>
      </div>

      {/* Speedometer Gauge Hero */}
      <div className="px-4 mb-4">
        <div className="bg-gradient-to-b from-[#0e172a] via-[#091020] to-[#060b17] rounded-3xl p-6 border border-slate-700/80 flex flex-col items-center justify-center relative overflow-hidden shadow-2xl">
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-nordic-cyan/10 via-transparent to-transparent pointer-events-none"></div>

          {/* SVG Gauge */}
          <div className="relative w-64 h-44 flex items-center justify-center">
            <svg viewBox="0 0 200 130" className="w-full h-full">
              {/* Outer Glow Halo */}
              <defs>
                <linearGradient id="speedGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3A86FF" />
                  <stop offset="50%" stopColor="#00E5FF" />
                  <stop offset="100%" stopColor="#00F5D4" />
                </linearGradient>
                <filter id="gaugeGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Background Arc */}
              <path
                d="M 20 105 A 80 80 0 0 1 180 105"
                fill="none"
                stroke="#1E293B"
                strokeWidth="14"
                strokeLinecap="round"
              />

              {/* Gauge Tick Markers */}
              {[0, 100, 200, 300, 400, 500].map((tick, idx) => {
                const angle = (idx / 5) * 180 - 180;
                const rad = (angle * Math.PI) / 180;
                const x1 = 100 + 64 * Math.cos(rad);
                const y1 = 105 + 64 * Math.sin(rad);
                const x2 = 100 + 72 * Math.cos(rad);
                const y2 = 105 + 72 * Math.sin(rad);
                return (
                  <line
                    key={tick}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#475569"
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* Progress Arc */}
              <path
                d="M 20 105 A 80 80 0 0 1 180 105"
                fill="none"
                stroke="url(#speedGradient)"
                strokeWidth="14"
                strokeLinecap="round"
                filter="url(#gaugeGlow)"
                strokeDasharray="251"
                strokeDashoffset={251 - (251 * Math.min(currentSpeed, 500)) / 500}
                className="transition-all duration-150 ease-out"
              />
            </svg>

            {/* Gauge Number Center */}
            <div className="absolute bottom-3 flex flex-col items-center">
              <span className="font-mono text-4xl font-black text-white tracking-tight drop-shadow-md">
                {currentSpeed || (testResult ? testResult.downloadMbps : '0.0')}
              </span>
              <span className="text-xs font-bold text-nordic-cyan uppercase font-mono tracking-widest mt-0.5">
                Mbps
              </span>
              <span className="text-[11px] font-semibold text-slate-300 mt-1 bg-slate-900/90 px-2.5 py-0.5 rounded-full border border-slate-700">
                {phase === 'idle'
                  ? 'Ready to test'
                  : phase === 'ping'
                  ? '⚡ Testing Latency...'
                  : phase === 'download'
                  ? '↓ Testing Download...'
                  : phase === 'upload'
                  ? '↑ Testing Upload...'
                  : '✅ Test Completed'}
              </span>
            </div>
          </div>

          {/* Test Action Button (Ultra-clear high-contrast text) */}
          <div className="mt-5 w-full flex justify-center">
            <button
              onClick={runTest}
              disabled={isRunning}
              className="w-full max-w-[280px] py-3.5 px-6 rounded-2xl font-extrabold text-sm tracking-wide flex items-center justify-center gap-2.5 transition-all transform active:scale-95 shadow-lg border border-nordic-cyan/50 bg-gradient-to-r from-nordic-blue via-[#00B4D8] to-nordic-cyan text-white hover:brightness-110 disabled:opacity-50 cursor-pointer"
            >
              {isRunning ? (
                <>
                  <Activity className="w-5 h-5 animate-spin text-white" />
                  <span className="text-white drop-shadow">Measuring Bandwidth...</span>
                </>
              ) : testResult ? (
                <>
                  <RotateCcw className="w-4 h-4 text-white stroke-[2.5]" />
                  <span className="text-white drop-shadow font-black">Test Again</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 text-white fill-white stroke-[2.5]" />
                  <span className="text-white drop-shadow font-black">Start Speed Test</span>
                </>
              )}
            </button>
          </div>

          {/* Server Info Tag */}
          <div className="mt-4 pt-3 border-t border-slate-800 w-full flex items-center justify-between text-xs text-slate-300">
            <span className="flex items-center gap-1.5 font-medium">
              <Server className="w-3.5 h-3.5 text-nordic-cyan" />
              <span>{currentServer.flag} {currentServer.city}, {currentServer.country}</span>
            </span>
            <span className="font-mono text-[10px] bg-slate-800 text-nordic-teal font-bold px-2 py-0.5 rounded border border-slate-700">
              {protocol.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* Metrics Row (Ping, Jitter, Download, Upload) */}
      <div className="px-4 mb-4">
        <div className="grid grid-cols-4 gap-2">
          {/* Ping */}
          <div className="bg-slate-900/90 p-3 rounded-2xl border border-slate-800 text-center shadow-md">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Ping</span>
            <p className="font-mono text-sm font-black text-emerald-400 mt-1">
              {livePing || testResult?.pingMs || currentServer.latency} <span className="text-[10px]">ms</span>
            </p>
          </div>

          {/* Jitter */}
          <div className="bg-slate-900/90 p-3 rounded-2xl border border-slate-800 text-center shadow-md">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Jitter</span>
            <p className="font-mono text-sm font-black text-nordic-cyan mt-1">
              {liveJitter || testResult?.jitterMs || 2} <span className="text-[10px]">ms</span>
            </p>
          </div>

          {/* Download */}
          <div className="bg-slate-900/90 p-3 rounded-2xl border border-slate-800 text-center shadow-md">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Download</span>
            <p className="font-mono text-sm font-black text-nordic-teal mt-1">
              {liveDownload || testResult?.downloadMbps || '--'} <span className="text-[10px]">M</span>
            </p>
          </div>

          {/* Upload */}
          <div className="bg-slate-900/90 p-3 rounded-2xl border border-slate-800 text-center shadow-md">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Upload</span>
            <p className="font-mono text-sm font-black text-nordic-blue mt-1">
              {liveUpload || testResult?.uploadMbps || '--'} <span className="text-[10px]">M</span>
            </p>
          </div>
        </div>
      </div>

      {/* Speed Test History */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <History className="w-4 h-4 text-slate-400" />
            <h4 className="text-xs font-bold text-slate-200 font-display uppercase tracking-wider">
              Previous Speed Tests
            </h4>
          </div>
          {speedTestHistory.length > 0 && (
            <span className="text-[10px] text-slate-400 font-mono">
              {speedTestHistory.length} recorded
            </span>
          )}
        </div>

        {speedTestHistory.length === 0 ? (
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 text-center text-xs text-slate-400">
            No speed test results recorded yet. Tap <strong className="text-nordic-cyan">Start Speed Test</strong> above to test your VPN tunnel.
          </div>
        ) : (
          <div className="space-y-2">
            {speedTestHistory.slice(0, 5).map(res => (
              <div
                key={res.id}
                className="bg-slate-900/80 hover:bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs transition-colors"
              >
                <div>
                  <p className="font-bold text-white flex items-center gap-1.5">
                    <span>{res.server}</span>
                  </p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">{res.timestamp}</p>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs font-bold">
                  <span className="text-nordic-teal">↓ {res.downloadMbps} Mbps</span>
                  <span className="text-nordic-blue">↑ {res.uploadMbps} Mbps</span>
                  <span className="text-slate-400">{res.pingMs}ms</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
