import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUp, Activity, Gauge } from 'lucide-react';
import { useVpn } from '../../context/VpnContext';

export const TrafficGraph: React.FC = () => {
  const { telemetry, status } = useVpn();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const isConnected = status === 'connected';

  // Format bytes to human readable format
  const formatSpeed = (bytesPerSec: number) => {
    if (bytesPerSec === 0) return '0.0 KB/s';
    if (bytesPerSec > 1024 * 1024) {
      return `${(bytesPerSec / (1024 * 1024)).toFixed(1)} MB/s`;
    }
    return `${(bytesPerSec / 1024).toFixed(0)} KB/s`;
  };

  const formatTotal = (bytes: number) => {
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  };

  // Draw continuous smooth waveform on HTML5 canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    if (!isConnected) {
      // Flat idle line
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.2)';
      ctx.lineWidth = 2;
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();
      return;
    }

    const downHistory = telemetry.downloadHistory;
    const maxVal = Math.max(...downHistory, 80);

    // Draw Download Area (Cyan/Teal Gradient)
    const step = width / (downHistory.length - 1);

    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, 'rgba(0, 229, 255, 0.45)');
    grad.addColorStop(1, 'rgba(0, 229, 255, 0.0)');

    ctx.beginPath();
    ctx.moveTo(0, height);

    for (let i = 0; i < downHistory.length; i++) {
      const x = i * step;
      const normalized = (downHistory[i] / maxVal) * (height - 10);
      const y = height - normalized - 5;
      if (i === 0) ctx.lineTo(x, y);
      else {
        // Curve to point
        const prevX = (i - 1) * step;
        const prevNorm = (downHistory[i - 1] / maxVal) * (height - 10);
        const prevY = height - prevNorm - 5;
        const cpX = (prevX + x) / 2;
        ctx.bezierCurveTo(cpX, prevY, cpX, y, x, y);
      }
    }

    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Draw Download Line Stroke
    ctx.beginPath();
    for (let i = 0; i < downHistory.length; i++) {
      const x = i * step;
      const normalized = (downHistory[i] / maxVal) * (height - 10);
      const y = height - normalized - 5;
      if (i === 0) ctx.moveTo(x, y);
      else {
        const prevX = (i - 1) * step;
        const prevNorm = (downHistory[i - 1] / maxVal) * (height - 10);
        const prevY = height - prevNorm - 5;
        const cpX = (prevX + x) / 2;
        ctx.bezierCurveTo(cpX, prevY, cpX, y, x, y);
      }
    }
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Draw pulsing active node dot on the latest value
    const lastX = width - 2;
    const lastNorm = (downHistory[downHistory.length - 1] / maxVal) * (height - 10);
    const lastY = height - lastNorm - 5;

    ctx.beginPath();
    ctx.arc(lastX, lastY, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#00F5D4';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

  }, [telemetry.downloadHistory, isConnected]);

  return (
    <div className="w-full px-4 mb-4">
      <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-4 border border-slate-800 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-nordic-cyan" />
            <h4 className="text-xs font-bold text-slate-200 tracking-wide font-display">
              Live Network Telemetry
            </h4>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-nordic-teal">
            <span className="w-2 h-2 rounded-full bg-nordic-teal animate-pulse"></span>
            <span>{telemetry.ping} ms ping</span>
          </div>
        </div>

        {/* Speed Numbers */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Download */}
          <div className="flex items-center gap-2 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80">
            <div className="w-7 h-7 rounded-lg bg-nordic-cyan/20 text-nordic-cyan flex items-center justify-center">
              <ArrowDown className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-medium">Download</span>
              <p className="font-mono text-xs font-bold text-nordic-cyan">
                {formatSpeed(telemetry.downloadSpeed)}
              </p>
            </div>
          </div>

          {/* Upload */}
          <div className="flex items-center gap-2 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80">
            <div className="w-7 h-7 rounded-lg bg-nordic-blue/20 text-nordic-blue flex items-center justify-center">
              <ArrowUp className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-medium">Upload</span>
              <p className="font-mono text-xs font-bold text-nordic-blue">
                {formatSpeed(telemetry.uploadSpeed)}
              </p>
            </div>
          </div>
        </div>

        {/* Canvas Waveform */}
        <div className="relative w-full h-20 bg-slate-950/90 rounded-xl overflow-hidden border border-slate-800/80 flex items-center justify-center">
          <canvas
            ref={canvasRef}
            width={340}
            height={80}
            className="w-full h-full object-cover"
          />
          {!isConnected && (
            <span className="absolute text-[11px] text-slate-500 font-mono">
              Tunnel idle • No traffic active
            </span>
          )}
        </div>

        {/* Total Session Data */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60 text-[10px] text-slate-400 font-mono">
          <span>Session In: {formatTotal(telemetry.totalDownloaded)}</span>
          <span>Session Out: {formatTotal(telemetry.totalUploaded)}</span>
        </div>
      </div>
    </div>
  );
};
