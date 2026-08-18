import React, { useState, useEffect, useMemo } from 'react';
import { useVpn } from '../../context/VpnContext';
import { VpnServer } from '../../types/vpn';
import { 
  Zap, 
  ShieldCheck, 
  MapPin, 
  Navigation, 
  Plus, 
  Minus, 
  RotateCcw, 
  ArrowRight,
  Maximize2,
  Radio,
  Lock,
  Layers,
  Sparkles,
  Info
} from 'lucide-react';

export const WorldMapView: React.FC = () => {
  const { 
    servers, 
    currentServer, 
    userRealIp, 
    selectServer, 
    status, 
    connectVpn, 
    disconnectVpn, 
    protocol 
  } = useVpn();

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [selectedPin, setSelectedPin] = useState<VpnServer | null>(currentServer);
  const [showRouteHud, setShowRouteHud] = useState(true);

  const isConnected = status === 'connected';
  const isConnecting = status === 'connecting' || status === 'disconnecting';

  // Coordinate Conversion (Equirectangular Projection)
  // Latitude: 90 to -90 -> Y: 0 to 450
  // Longitude: -180 to 180 -> X: 0 to 900
  const projectCoords = (lat: number, lng: number) => {
    const x = ((lng + 180) / 360) * 900;
    const y = ((90 - lat) / 180) * 450;
    return { x, y };
  };

  // Haversine Distance Calculation (in kilometers)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  };

  // User Origin Coordinates
  const userLat = userRealIp?.coordinates ? userRealIp.coordinates[0] : 32.7767;
  const userLng = userRealIp?.coordinates ? userRealIp.coordinates[1] : -96.7970;
  const origin = projectCoords(userLat, userLng);

  // Target / Active Destination Coordinates
  const targetServer = selectedPin || currentServer;
  const dest = projectCoords(targetServer.coordinates[0], targetServer.coordinates[1]);

  // Distance between Origin and Destination
  const distanceKm = useMemo(() => {
    return calculateDistance(userLat, userLng, targetServer.coordinates[0], targetServer.coordinates[1]);
  }, [userLat, userLng, targetServer]);

  // Compute Quadratic Bezier Curve for the laser arc
  const arcPath = useMemo(() => {
    const dx = dest.x - origin.x;
    const dy = dest.y - origin.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    // Elevate curve apex upwards based on distance
    const elevation = Math.min(80, Math.max(30, dist * 0.22));
    const midX = (origin.x + dest.x) / 2;
    const midY = (origin.y + dest.y) / 2 - elevation;

    return {
      d: `M ${origin.x} ${origin.y} Q ${midX} ${midY} ${dest.x} ${dest.y}`,
      midX,
      midY,
    };
  }, [origin.x, origin.y, dest.x, dest.y]);

  // Second Hop Arc (for Double VPN)
  const doubleHopArc = useMemo(() => {
    if (targetServer.specialty !== 'double-vpn' || !targetServer.secondHop) return null;
    
    // Default second hop coordinates (e.g. Switzerland or Netherlands)
    const hopLat = targetServer.secondHop.country === 'Switzerland' ? 47.3769 : 52.3676;
    const hopLng = targetServer.secondHop.country === 'Switzerland' ? 8.5417 : 4.9041;
    const hopPos = projectCoords(hopLat, hopLng);

    const midX = (dest.x + hopPos.x) / 2;
    const midY = (dest.y + hopPos.y) / 2 - 35;

    return {
      pos: hopPos,
      d: `M ${dest.x} ${dest.y} Q ${midX} ${midY} ${hopPos.x} ${hopPos.y}`,
      flag: targetServer.secondHop.flag,
      city: targetServer.secondHop.city,
    };
  }, [targetServer, dest.x, dest.y]);

  // Center & Frame Route automatically
  const centerRoute = () => {
    const centerX = (origin.x + dest.x) / 2;
    const centerY = (origin.y + dest.y) / 2;
    
    // Calculate required zoom to frame both points
    const dx = Math.abs(dest.x - origin.x);
    const dy = Math.abs(dest.y - origin.y);
    const maxSpan = Math.max(dx, dy);
    
    let targetZoom = 1.3;
    if (maxSpan > 450) targetZoom = 0.9;
    else if (maxSpan > 250) targetZoom = 1.2;
    else targetZoom = 1.6;

    // Center in SVG viewBox (450x225 offset)
    const targetPanX = (450 - centerX) * 0.6;
    const targetPanY = (225 - centerY) * 0.6;

    setZoom(targetZoom);
    setPan({ x: targetPanX, y: targetPanY });
  };

  // Zoom controls
  const zoomIn = () => setZoom(prev => Math.min(prev + 0.3, 3));
  const zoomOut = () => setZoom(prev => Math.max(prev - 0.3, 0.8));
  const resetMap = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Mouse / Touch Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div className="relative w-full h-[650px] bg-[#050914] overflow-hidden select-none flex flex-col">
      {/* Top Map Header & Route HUD */}
      <div className="absolute top-2 inset-x-3 z-30 flex flex-col gap-2 pointer-events-none">
        <div className="flex items-center justify-between pointer-events-auto">
          {/* Title Pill */}
          <div className="bg-slate-900/95 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-slate-800 flex items-center gap-2 text-xs shadow-xl">
            <Radio className="w-3.5 h-3.5 text-nordic-cyan animate-pulse" />
            <span className="font-bold text-white font-display tracking-wide">Live Route Map</span>
            <span className="text-[10px] text-nordic-teal font-mono font-bold bg-nordic-teal/15 px-1.5 py-0.5 rounded border border-nordic-teal/30">
              {isConnected ? 'ENCRYPTED' : 'READY'}
            </span>
          </div>

          {/* Map Controls */}
          <div className="flex items-center gap-1 bg-slate-900/95 backdrop-blur-md p-1 rounded-2xl border border-slate-800 shadow-xl">
            <button
              onClick={centerRoute}
              className="px-2 py-1 flex items-center gap-1 rounded-xl text-slate-300 hover:text-nordic-cyan hover:bg-slate-800 text-[10px] font-bold transition-all"
              title="Fit & Center Active Connection Route"
            >
              <Maximize2 className="w-3 h-3" />
              <span>Center Route</span>
            </button>
            <div className="w-[1px] h-4 bg-slate-800"></div>
            <button
              onClick={zoomIn}
              className="w-6 h-6 flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              title="Zoom In"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={zoomOut}
              className="w-6 h-6 flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              title="Zoom Out"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={resetMap}
              className="w-6 h-6 flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              title="Reset View"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* WHERE-TO-WHERE Connection Route HUD */}
        {showRouteHud && (
          <div className="w-full bg-[#081022]/95 backdrop-blur-xl rounded-2xl p-2.5 border border-slate-700/80 shadow-2xl pointer-events-auto animate-in fade-in slide-in-from-top-1 duration-300">
            <div className="flex items-center justify-between gap-2">
              {/* Origin (User Location) */}
              <div className="flex-1 bg-slate-950/80 p-2 rounded-xl border border-slate-800 flex items-center gap-2">
                <span className="text-xl flex-shrink-0">{userRealIp?.flag || '📍'}</span>
                <div className="truncate">
                  <div className="flex items-center gap-1">
                    <span className="text-[9px] uppercase font-bold text-amber-400">YOUR ORIGIN</span>
                  </div>
                  <p className="text-xs font-bold text-white truncate">
                    {userRealIp?.city || 'Local Area'}
                  </p>
                  <p className="font-mono text-[9px] text-slate-400 truncate">
                    {userRealIp?.ip || 'Real Public IP'}
                  </p>
                </div>
              </div>

              {/* Tunnel Connector Badge */}
              <div className="flex flex-col items-center justify-center px-1">
                <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-nordic-cyan">
                  <span className="w-1.5 h-1.5 rounded-full bg-nordic-cyan animate-pulse"></span>
                  <span>{distanceKm.toLocaleString()} km</span>
                </div>
                <div className="w-12 h-0.5 my-1 bg-gradient-to-r from-amber-400 via-nordic-cyan to-nordic-teal relative flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-nordic-cyan animate-ping"></div>
                </div>
                <span className="text-[8px] font-mono text-slate-400 uppercase font-semibold">
                  {targetServer.latency}ms • {protocol.toUpperCase()}
                </span>
              </div>

              {/* Destination (Exit Node) */}
              <div className={`flex-1 p-2 rounded-xl border flex items-center gap-2 ${
                isConnected
                  ? 'bg-[#0a2328]/90 border-nordic-teal/50'
                  : 'bg-slate-950/80 border-slate-800'
              }`}>
                <span className="text-xl flex-shrink-0">{targetServer.flag}</span>
                <div className="truncate">
                  <div className="flex items-center gap-1">
                    <span className={`text-[9px] uppercase font-bold ${
                      isConnected ? 'text-nordic-teal' : 'text-nordic-cyan'
                    }`}>
                      {isConnected ? 'SECURED EXIT' : 'TARGET NODE'}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-white truncate">
                    {targetServer.city}
                  </p>
                  <p className="font-mono text-[9px] text-slate-400 truncate">
                    {targetServer.ip}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Interactive Vector SVG Map */}
      <div
        className="w-full h-full cursor-grab active:cursor-grabbing flex items-center justify-center pt-8"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <svg
          viewBox="0 0 900 450"
          className="w-full h-full"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
            transition: isDragging ? 'none' : 'transform 0.25s cubic-bezier(0.2, 0, 0, 1)',
          }}
        >
          <defs>
            {/* Cyber Grid Pattern */}
            <pattern id="cyberGridDetail" width="45" height="45" patternUnits="userSpaceOnUse">
              <path d="M 45 0 L 0 0 0 45" fill="none" stroke="rgba(30, 41, 59, 0.45)" strokeWidth="0.5" />
              <circle cx="45" cy="45" r="1" fill="rgba(58, 134, 255, 0.3)" />
            </pattern>

            {/* Glowing Laser Gradients */}
            <linearGradient id="laserBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#00E5FF" stopOpacity="1" />
              <stop offset="100%" stopColor="#00F5D4" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="doubleHopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00F5D4" stopOpacity="1" />
              <stop offset="100%" stopColor="#7928CA" stopOpacity="1" />
            </linearGradient>

            {/* Node Neon Filter */}
            <filter id="neonHalo" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Particle Glow Filter */}
            <filter id="particleGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Map Base Background */}
          <rect width="900" height="450" fill="#060B18" />
          <rect width="900" height="450" fill="url(#cyberGridDetail)" />

          {/* Graticule Lat/Long Guide Lines */}
          <line x1="0" y1="225" x2="900" y2="225" stroke="rgba(58, 134, 255, 0.15)" strokeWidth="0.8" strokeDasharray="4 4" />
          <line x1="450" y1="0" x2="450" y2="450" stroke="rgba(58, 134, 255, 0.15)" strokeWidth="0.8" strokeDasharray="4 4" />
          <line x1="0" y1="112.5" x2="900" y2="112.5" stroke="rgba(58, 134, 255, 0.08)" strokeWidth="0.5" />
          <line x1="0" y1="337.5" x2="900" y2="337.5" stroke="rgba(58, 134, 255, 0.08)" strokeWidth="0.5" />

          {/* High-Tech Realistic Vector Continents */}
          <g fill="#0F1B35" stroke="#1E325C" strokeWidth="1">
            {/* North America */}
            <path d="M90 60 Q140 40 220 50 Q280 70 280 120 Q290 150 250 175 Q210 200 190 230 Q170 220 130 180 Q85 130 90 60 Z" />
            <path d="M190 230 Q215 260 225 290 Q205 300 180 270 Q180 240 190 230 Z" />
            {/* Greenland */}
            <path d="M300 35 Q340 30 360 60 Q340 90 310 80 Q290 60 300 35 Z" />
            {/* South America */}
            <path d="M225 290 Q290 300 310 350 Q285 425 245 440 Q215 390 225 340 Z" />
            {/* Europe & UK */}
            <path d="M410 70 Q430 65 435 90 Q420 100 410 70 Z" /> {/* UK */}
            <path d="M430 75 Q500 65 520 115 Q485 160 440 155 Q410 125 430 75 Z" /> {/* Western/Central Europe */}
            <path d="M460 45 Q480 35 495 65 Q465 65 460 45 Z" /> {/* Scandinavia */}
            {/* Africa */}
            <path d="M420 165 Q515 165 535 240 Q515 345 460 375 Q410 325 395 240 Q410 185 420 165 Z" />
            {/* Asia */}
            <path d="M520 65 Q705 55 770 120 Q750 225 665 255 Q585 225 535 160 Q520 105 520 65 Z" />
            {/* India */}
            <path d="M600 180 Q640 185 645 240 Q620 260 595 220 Z" />
            {/* Japan */}
            <path d="M755 135 Q775 135 770 170 Q755 165 755 135 Z" />
            {/* Southeast Asian Islands */}
            <path d="M680 240 Q710 240 705 270 Q675 265 680 240 Z" />
            <path d="M715 250 Q740 250 735 275 Q710 270 715 250 Z" />
            {/* Australia */}
            <path d="M695 300 Q785 290 810 340 Q770 390 715 375 Q675 340 695 300 Z" />
            {/* New Zealand */}
            <path d="M825 370 Q840 370 835 400 Q820 395 825 370 Z" />
          </g>

          {/* CURVED BALLISTIC WHERE-TO-WHERE LASER ARC */}
          <g>
            {/* Glowing Background Blur for Arc */}
            <path
              d={arcPath.d}
              fill="none"
              stroke="#00E5FF"
              strokeWidth="5"
              opacity="0.3"
              filter="url(#neonHalo)"
            />

            {/* Sharp Laser Beam with Animated Dash Pulse */}
            <path
              id="laserPath"
              d={arcPath.d}
              fill="none"
              stroke="url(#laserBeamGrad)"
              strokeWidth="2.5"
              strokeDasharray="8 5"
              className="animate-pulse"
            />

            {/* Flying Encrypted Data Photons (Traveling Packets) */}
            <circle r="4.5" fill="#00F5D4" filter="url(#particleGlow)">
              <animateMotion
                dur="2.2s"
                repeatCount="indefinite"
                path={arcPath.d}
                keyPoints="0;1"
                keyTimes="0;1"
              />
            </circle>

            <circle r="3" fill="#FFFFFF">
              <animateMotion
                dur="2.2s"
                repeatCount="indefinite"
                path={arcPath.d}
                keyPoints="0;1"
                keyTimes="0;1"
              />
            </circle>

            {/* Return Packet (Reverse flow) */}
            <circle r="3.5" fill="#3A86FF" filter="url(#particleGlow)">
              <animateMotion
                dur="2.2s"
                begin="1.1s"
                repeatCount="indefinite"
                path={arcPath.d}
                keyPoints="1;0"
                keyTimes="0;1"
              />
            </circle>

            {/* Double VPN Multi-Hop Secondary Arc (if active) */}
            {doubleHopArc && (
              <g>
                <path
                  id="hopPath"
                  d={doubleHopArc.d}
                  fill="none"
                  stroke="url(#doubleHopGrad)"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                <circle r="4" fill="#7928CA" filter="url(#particleGlow)">
                  <animateMotion
                    dur="1.8s"
                    repeatCount="indefinite"
                    path={doubleHopArc.d}
                  />
                </circle>
                {/* Secondary Hop Pin */}
                <circle cx={doubleHopArc.pos.x} cy={doubleHopArc.pos.y} r="5" fill="#7928CA" filter="url(#neonHalo)" />
                <text
                  x={doubleHopArc.pos.x}
                  y={doubleHopArc.pos.y - 8}
                  textAnchor="middle"
                  fill="#E9D5FF"
                  fontSize="8"
                  fontWeight="bold"
                >
                  2nd Hop: {doubleHopArc.city}
                </text>
              </g>
            )}
          </g>

          {/* ALL WORLD SERVER NODES */}
          {servers.map(srv => {
            const { x, y } = projectCoords(srv.coordinates[0], srv.coordinates[1]);
            const isTarget = targetServer.id === srv.id;
            const isConnectedTarget = isTarget && isConnected;

            return (
              <g
                key={srv.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPin(srv);
                }}
                className="cursor-pointer group"
              >
                {/* Node Outer Halo on selected or hover */}
                {isTarget && (
                  <>
                    <circle
                      cx={x}
                      cy={y}
                      r="16"
                      fill="none"
                      stroke={isConnectedTarget ? '#00F5D4' : '#00E5FF'}
                      strokeWidth="1.5"
                      opacity="0.8"
                      className="radar-ring-1"
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r="24"
                      fill="none"
                      stroke={isConnectedTarget ? '#00F5D4' : '#00E5FF'}
                      strokeWidth="1"
                      opacity="0.4"
                      className="radar-ring-2"
                    />
                  </>
                )}

                {/* Node Core Circle */}
                <circle
                  cx={x}
                  cy={y}
                  r={isTarget ? '6.5' : '3.5'}
                  fill={
                    isConnectedTarget
                      ? '#00F5D4'
                      : isTarget
                      ? '#00E5FF'
                      : srv.specialty === 'pritunl'
                      ? '#A855F7'
                      : srv.specialty === 'double-vpn'
                      ? '#F59E0B'
                      : '#38BDF8'
                  }
                  filter="url(#neonHalo)"
                  className="transition-all duration-200 group-hover:scale-125"
                />

                {/* Text Label on Zoom / Selection */}
                {(zoom >= 1.3 || isTarget) && (
                  <g className="pointer-events-none">
                    <rect
                      x={x - 24}
                      y={y - 18}
                      width="48"
                      height="12"
                      rx="3"
                      fill="#0B132B"
                      stroke={isTarget ? '#00E5FF' : '#1E293B'}
                      strokeWidth="0.8"
                      opacity="0.9"
                    />
                    <text
                      x={x}
                      y={y - 9}
                      textAnchor="middle"
                      fill="#F8FAFC"
                      fontSize="7"
                      fontFamily="Plus Jakarta Sans"
                      fontWeight="bold"
                    >
                      {srv.city}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* USER ORIGIN PIN (WHERE) */}
          <g>
            {/* Origin Pulsing Rings */}
            <circle
              cx={origin.x}
              cy={origin.y}
              r="14"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.5"
              opacity="0.8"
              className="radar-ring-1"
            />
            {/* Origin Center Point */}
            <circle
              cx={origin.x}
              cy={origin.y}
              r="6"
              fill="#F59E0B"
              filter="url(#neonHalo)"
            />
            <circle cx={origin.x} cy={origin.y} r="2.5" fill="#FFFFFF" />

            {/* Origin Label Callout */}
            <g className="pointer-events-none">
              <rect
                x={origin.x - 36}
                y={origin.y + 10}
                width="72"
                height="14"
                rx="4"
                fill="#1E1B18"
                stroke="#F59E0B"
                strokeWidth="1"
                opacity="0.95"
              />
              <text
                x={origin.x}
                y={origin.y + 20}
                textAnchor="middle"
                fill="#FEF08A"
                fontSize="7.5"
                fontWeight="900"
                fontFamily="Plus Jakarta Sans"
              >
                📍 YOU ({userRealIp?.city || 'Local Area'})
              </text>
            </g>
          </g>

          {/* DESTINATION EXIT PIN (TO WHERE) */}
          <g>
            <circle
              cx={dest.x}
              cy={dest.y}
              r="6.5"
              fill={isConnected ? '#00F5D4' : '#00E5FF'}
              filter="url(#neonHalo)"
            />
            <circle cx={dest.x} cy={dest.y} r="2.5" fill="#FFFFFF" />

            {/* Destination Label Callout */}
            <g className="pointer-events-none">
              <rect
                x={dest.x - 42}
                y={dest.y - 25}
                width="84"
                height="14"
                rx="4"
                fill="#0A1D24"
                stroke={isConnected ? '#00F5D4' : '#00E5FF'}
                strokeWidth="1"
                opacity="0.95"
              />
              <text
                x={dest.x}
                y={dest.y - 15}
                textAnchor="middle"
                fill={isConnected ? '#A7F3D0' : '#E0F2FE'}
                fontSize="7.5"
                fontWeight="900"
                fontFamily="Plus Jakarta Sans"
              >
                🛡️ EXIT: {targetServer.city}
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Selected Location Bottom Sheet / Floating Action Card */}
      {targetServer && (
        <div className="absolute bottom-2 inset-x-3 z-30 bg-[#081226]/95 backdrop-blur-2xl border border-slate-700/80 rounded-3xl p-3.5 shadow-2xl animate-in slide-in-from-bottom duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl flex-shrink-0 drop-shadow-md">{targetServer.flag}</span>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-black text-white font-display">
                    {targetServer.city}, {targetServer.country}
                  </h4>
                  <span className="text-[10px] bg-slate-900 text-nordic-cyan font-bold px-2 py-0.5 rounded-full font-mono border border-slate-700">
                    {targetServer.latency} ms
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-0.5 flex items-center gap-2">
                  <span>{targetServer.name}</span>
                  <span className="text-slate-500">•</span>
                  <span>Load: <strong className="text-nordic-teal">{targetServer.load}%</strong></span>
                </p>
              </div>
            </div>

            {/* Connect / Disconnect High-Contrast Button */}
            {currentServer.id === targetServer.id && isConnected ? (
              <button
                onClick={disconnectVpn}
                className="px-4 py-2.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded-2xl text-xs font-black transition-all shadow-md active:scale-95"
              >
                Disconnect
              </button>
            ) : (
              <button
                onClick={() => {
                  selectServer(targetServer);
                  connectVpn(targetServer);
                }}
                className="px-5 py-2.5 bg-gradient-to-r from-nordic-blue via-nordic-cyan to-nordic-teal text-white hover:brightness-110 rounded-2xl text-xs font-black flex items-center gap-1.5 shadow-neon-cyan transition-all transform active:scale-95 border border-white/20"
              >
                <Zap className="w-4 h-4 fill-white text-white" />
                <span className="drop-shadow">Connect to Node</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
