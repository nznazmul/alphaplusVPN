import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  VpnStatus,
  VpnProtocol,
  VpnServer,
  IpDetails,
  TrafficTelemetry,
  ConnectionLog,
  ThreatStats,
  MeshnetDevice,
  SpeedTestResult,
  SplitTunnelApp,
  DnsConfig,
  DarkWebBreach
} from '../types/vpn';
import { INITIAL_SERVERS } from '../data/serversData';
import { IpService } from '../services/ipService';
import confetti from 'canvas-confetti';

interface VpnContextType {
  status: VpnStatus;
  servers: VpnServer[];
  currentServer: VpnServer;
  userRealIp: IpDetails | null;
  activeIp: IpDetails | null;
  protocol: VpnProtocol;
  telemetry: TrafficTelemetry;
  connectionTime: number; // in seconds
  connectionLogs: ConnectionLog[];
  threatStats: ThreatStats;
  meshnetDevices: MeshnetDevice[];
  speedTestHistory: SpeedTestResult[];
  splitTunnelApps: SplitTunnelApp[];
  dnsConfig: DnsConfig;
  killSwitchEnabled: boolean;
  autoConnectEnabled: boolean;
  activeTab: string;
  tabHistory: string[];
  canGoBack: boolean;
  isQuickConnecting: boolean;
  hasVpnPermission: boolean;
  isPermissionModalOpen: boolean;

  // Actions
  connectVpn: (server?: VpnServer) => Promise<void>;
  disconnectVpn: () => void;
  pauseVpn: (minutes: number) => void;
  resumeVpn: () => void;
  selectServer: (server: VpnServer) => void;
  toggleFavorite: (serverId: string) => void;
  addCustomServer: (server: VpnServer) => void;
  setProtocol: (proto: VpnProtocol) => void;
  toggleThreatProtection: () => void;
  toggleKillSwitch: () => void;
  toggleAutoConnect: () => void;
  toggleAppBypass: (appId: string) => void;
  setDnsConfig: (config: DnsConfig) => void;
  addMeshnetDevice: (name: string, os: MeshnetDevice['os']) => void;
  toggleMeshnetRouting: (deviceId: string) => void;
  addSpeedTestResult: (result: SpeedTestResult) => void;
  setActiveTab: (tab: string) => void;
  goBack: () => void;
  grantVpnPermission: () => void;
  closePermissionModal: () => void;
  requestVpnPermission: () => void;
  clearLogs: () => void;
}

const DEFAULT_SPLIT_APPS: SplitTunnelApp[] = [
  { id: '1', name: 'Google Chrome', packageName: 'com.android.chrome', icon: '🌐', category: 'Browser', bypassed: false },
  { id: '2', name: 'Netflix', packageName: 'com.netflix.mediaclient', icon: '🎬', category: 'Entertainment', bypassed: false },
  { id: '3', name: 'Chase Mobile & Banking', packageName: 'com.chase.sig.android', icon: '🏦', category: 'Finance', bypassed: true },
  { id: '4', name: 'WhatsApp Messenger', packageName: 'com.whatsapp', icon: '💬', category: 'Communication', bypassed: false },
  { id: '5', name: 'Spotify Music', packageName: 'com.spotify.music', icon: '🎵', category: 'Music', bypassed: false },
  { id: '6', name: 'YouTube & Music', packageName: 'com.google.android.youtube', icon: '▶️', category: 'Entertainment', bypassed: false },
  { id: '7', name: 'Binance Crypto', packageName: 'com.binance.dev', icon: '🪙', category: 'Finance', bypassed: true },
];

const DEFAULT_MESHNET_DEVICES: MeshnetDevice[] = [
  { id: 'dev-1', name: 'Samsung Galaxy S24 Ultra (This device)', os: 'android', ip: '100.64.0.1', isOnline: true, isThisDevice: true, routingEnabled: false, filesShared: 14 },
  { id: 'dev-2', name: 'MacBook Pro M3 Max (Office)', os: 'macos', ip: '100.64.0.2', isOnline: true, isThisDevice: false, routingEnabled: true, filesShared: 82 },
  { id: 'dev-3', name: 'Custom Gaming Rig (Home)', os: 'windows', ip: '100.64.0.3', isOnline: true, isThisDevice: false, routingEnabled: false, filesShared: 45 },
  { id: 'dev-4', name: 'Ubuntu Pritunl Server Node', os: 'linux', ip: '100.64.0.4', isOnline: true, isThisDevice: false, routingEnabled: true, filesShared: 120 },
];

export const VpnContext = createContext<VpnContextType | undefined>(undefined);

export const VpnProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [servers, setServers] = useState<VpnServer[]>(INITIAL_SERVERS);
  const [currentServer, setCurrentServer] = useState<VpnServer>(INITIAL_SERVERS[0]);
  const [status, setStatus] = useState<VpnStatus>('disconnected');
  const [userRealIp, setUserRealIp] = useState<IpDetails | null>(null);
  const [activeIp, setActiveIp] = useState<IpDetails | null>(null);
  const [protocol, setProtocol] = useState<VpnProtocol>('nordlynx');
  const [connectionTime, setConnectionTime] = useState<number>(0);
  const [killSwitchEnabled, setKillSwitchEnabled] = useState<boolean>(true);
  const [autoConnectEnabled, setAutoConnectEnabled] = useState<boolean>(false);
  const [activeTab, setActiveTabState] = useState<string>('home');
  const [tabHistory, setTabHistory] = useState<string[]>(['home']);
  const [isQuickConnecting, setIsQuickConnecting] = useState<boolean>(false);

  const setActiveTab = useCallback((tab: string) => {
    setActiveTabState(prev => {
      if (prev !== tab) {
        setTabHistory(h => [...h, tab]);
        // Push browser history state for mobile back gesture compatibility
        window.history.pushState({ tab }, '', `#${tab}`);
      }
      return tab;
    });
  }, []);

  const goBack = useCallback(() => {
    setTabHistory(prevHistory => {
      if (prevHistory.length > 1) {
        const newHistory = prevHistory.slice(0, -1);
        const prevTab = newHistory[newHistory.length - 1] || 'home';
        setActiveTabState(prevTab);
        return newHistory;
      } else {
        setActiveTabState('home');
        return ['home'];
      }
    });
  }, []);

  // Listen to browser / Android hardware back button
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state && event.state.tab) {
        setActiveTabState(event.state.tab);
      } else {
        goBack();
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [goBack]);

  const canGoBack = tabHistory.length > 1 || activeTab !== 'home';

  const [hasVpnPermission, setHasVpnPermission] = useState<boolean>(() => {
    return localStorage.getItem('alpha_plus_vpn_permission') === 'granted';
  });
  const [isPermissionModalOpen, setIsPermissionModalOpen] = useState<boolean>(false);
  const [pendingServerToConnect, setPendingServerToConnect] = useState<VpnServer | null>(null);

  const [dnsConfig, setDnsConfig] = useState<DnsConfig>({ mode: 'nordlynx' });
  const [splitTunnelApps, setSplitTunnelApps] = useState<SplitTunnelApp[]>(DEFAULT_SPLIT_APPS);
  const [meshnetDevices, setMeshnetDevices] = useState<MeshnetDevice[]>(DEFAULT_MESHNET_DEVICES);
  const [speedTestHistory, setSpeedTestHistory] = useState<SpeedTestResult[]>([]);

  const [threatStats, setThreatStats] = useState<ThreatStats>({
    enabled: true,
    adsBlocked: 1420,
    trackersBlocked: 3840,
    maliciousDomainsBlocked: 27,
    dataSavedMb: 84.5,
    darkWebMonitored: true,
  });

  const [telemetry, setTelemetry] = useState<TrafficTelemetry>({
    downloadSpeed: 0,
    uploadSpeed: 0,
    totalDownloaded: 142000000,
    totalUploaded: 28000000,
    downloadHistory: Array(25).fill(0),
    uploadHistory: Array(25).fill(0),
    ping: 24,
  });

  const [connectionLogs, setConnectionLogs] = useState<ConnectionLog[]>([
    {
      id: 'log-0',
      timestamp: new Date().toLocaleTimeString(),
      level: 'info',
      message: 'Alpha Plus VPN Engine initialized. NordLynx (WireGuard) & Pritunl subsystems ready.',
    }
  ]);

  const addLog = useCallback((message: string, level: ConnectionLog['level'] = 'info') => {
    const newLog: ConnectionLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toLocaleTimeString(),
      level,
      message,
    };
    setConnectionLogs(prev => [newLog, ...prev].slice(0, 100));
  }, []);

  // Fetch real IP on load
  useEffect(() => {
    IpService.fetchRealIp().then(ipInfo => {
      setUserRealIp(ipInfo);
      if (status === 'disconnected') {
        setActiveIp(ipInfo);
      }
      addLog(`Real IP detected: ${ipInfo.ip} (${ipInfo.city}, ${ipInfo.country}) via ${ipInfo.isp}`, 'debug');
    });
  }, [addLog]);

  // Connection timer
  useEffect(() => {
    let interval: any;
    if (status === 'connected') {
      interval = setInterval(() => {
        setConnectionTime(prev => prev + 1);
      }, 1000);
    } else {
      setConnectionTime(0);
    }
    return () => clearInterval(interval);
  }, [status]);

  // Telemetry stream
  useEffect(() => {
    let interval: any;
    if (status === 'connected') {
      interval = setInterval(() => {
        const baseSpeed = currentServer.latency < 30 ? 45000 : 25000;
        const downJitter = Math.floor(Math.random() * 35000) + 15000;
        const upJitter = Math.floor(Math.random() * 8000) + 2000;

        const downloadSpeed = baseSpeed + downJitter;
        const uploadSpeed = Math.floor(baseSpeed / 4) + upJitter;

        setTelemetry(prev => {
          const newDownHist = [...prev.downloadHistory.slice(1), Math.round(downloadSpeed / 1024)];
          const newUpHist = [...prev.uploadHistory.slice(1), Math.round(uploadSpeed / 1024)];

          return {
            downloadSpeed,
            uploadSpeed,
            totalDownloaded: prev.totalDownloaded + downloadSpeed * 1024,
            totalUploaded: prev.totalUploaded + uploadSpeed * 1024,
            downloadHistory: newDownHist,
            uploadHistory: newUpHist,
            ping: Math.max(12, currentServer.latency + Math.floor((Math.random() - 0.5) * 6)),
          };
        });

        // Periodically increment threat blocking stats
        if (Math.random() > 0.6) {
          setThreatStats(prev => {
            if (!prev.enabled) return prev;
            return {
              ...prev,
              adsBlocked: prev.adsBlocked + 1,
              trackersBlocked: prev.trackersBlocked + Math.floor(Math.random() * 2 + 1),
              dataSavedMb: parseFloat((prev.dataSavedMb + 0.12).toFixed(2)),
            };
          });
        }
      }, 1500);
    } else {
      setTelemetry(prev => ({
        ...prev,
        downloadSpeed: 0,
        uploadSpeed: 0,
        downloadHistory: Array(25).fill(0),
        uploadHistory: Array(25).fill(0),
        ping: currentServer.latency,
      }));
    }
    return () => clearInterval(interval);
  }, [status, currentServer]);

  // Internal Connect VPN Execution
  const executeConnect = useCallback(async (serverToConnect: VpnServer) => {
    setCurrentServer(serverToConnect);
    setStatus('connecting');
    setIsQuickConnecting(true);

    addLog(`Initiating secure tunnel to ${serverToConnect.name} (${serverToConnect.city}, ${serverToConnect.country})...`, 'info');
    addLog(`Using protocol: ${protocol.toUpperCase()} with ChaCha20-Poly1305 / AES-256 cipher suite`, 'debug');

    if (serverToConnect.isPritunl) {
      addLog(`Pritunl Enterprise Zero-Trust session token verified. Connecting cluster: ${serverToConnect.pritunlOrg}`, 'info');
    }

    // Step 1: Resolve DNS
    await new Promise(r => setTimeout(r, 600));
    addLog(`DNS resolved ${serverToConnect.ip}:51820. Establishing secure socket...`, 'debug');

    // Step 2: Key exchange & Handshake
    await new Promise(r => setTimeout(r, 700));
    addLog(`Diffie-Hellman Key Exchange successful. Ephemeral public key signed.`, 'debug');

    // Step 3: Tun interface config
    await new Promise(r => setTimeout(r, 600));
    addLog(`Android VpnService tun0 interface created (MTU: 1420, IPv4/IPv6 dual stack).`, 'info');
    
    // Assign virtual IP
    const virtualIp = IpService.getVirtualIp(serverToConnect);
    setActiveIp(virtualIp);
    setStatus('connected');
    setIsQuickConnecting(false);

    addLog(`TUNNEL ESTABLISHED! Assigned Virtual IP: ${virtualIp.ip}. All traffic encrypted.`, 'success');

    // Celebratory confetti
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#00E5FF', '#00F5D4', '#3A86FF'],
      });
    } catch (e) {}
  }, [protocol, addLog]);

  // Connect VPN (checks for Android VpnService permission)
  const connectVpn = useCallback(async (targetServer?: VpnServer) => {
    const serverToConnect = targetServer || currentServer;
    
    if (!hasVpnPermission) {
      setPendingServerToConnect(serverToConnect);
      setIsPermissionModalOpen(true);
      return;
    }

    await executeConnect(serverToConnect);
  }, [hasVpnPermission, currentServer, executeConnect]);

  // Grant VPN Permission
  const grantVpnPermission = useCallback(() => {
    setHasVpnPermission(true);
    try {
      localStorage.setItem('alpha_plus_vpn_permission', 'granted');
    } catch (e) {}
    setIsPermissionModalOpen(false);
    addLog('Android VpnService system permission granted by user.', 'success');
    
    const target = pendingServerToConnect || currentServer;
    executeConnect(target);
    setPendingServerToConnect(null);
  }, [pendingServerToConnect, currentServer, executeConnect, addLog]);

  // Close Permission Modal
  const closePermissionModal = useCallback(() => {
    setIsPermissionModalOpen(false);
    setPendingServerToConnect(null);
    addLog('VPN connection permission request was cancelled.', 'warn');
  }, [addLog]);

  const requestVpnPermission = useCallback(() => {
    setIsPermissionModalOpen(true);
  }, []);

  // Disconnect VPN
  const disconnectVpn = useCallback(() => {
    setStatus('disconnecting');
    addLog(`Closing VPN tunnel to ${currentServer.name}...`, 'warn');

    setTimeout(() => {
      setStatus('disconnected');
      setActiveIp(userRealIp);
      addLog(`VPN Disconnected. IP restored to ${userRealIp?.ip || 'Public IP'}.`, 'warn');
    }, 600);
  }, [currentServer, userRealIp, addLog]);

  // Pause VPN
  const pauseVpn = useCallback((minutes: number) => {
    setStatus('paused');
    addLog(`VPN paused for ${minutes} minutes. Traffic temporarily unencrypted.`, 'warn');
    setTimeout(() => {
      if (status === 'paused') {
        connectVpn(currentServer);
      }
    }, minutes * 60 * 1000);
  }, [status, currentServer, connectVpn, addLog]);

  const resumeVpn = useCallback(() => {
    connectVpn(currentServer);
  }, [connectVpn, currentServer]);

  const selectServer = useCallback((server: VpnServer) => {
    setCurrentServer(server);
    if (status === 'connected') {
      connectVpn(server);
    }
  }, [status, connectVpn]);

  const toggleFavorite = useCallback((serverId: string) => {
    setServers(prev => prev.map(s => s.id === serverId ? { ...s, isFavorite: !s.isFavorite } : s));
  }, []);

  const addCustomServer = useCallback((newServer: VpnServer) => {
    setServers(prev => [newServer, ...prev]);
    setCurrentServer(newServer);
    addLog(`Imported new custom profile: ${newServer.name} (${newServer.ip})`, 'success');
  }, [addLog]);

  const toggleThreatProtection = useCallback(() => {
    setThreatStats(prev => ({ ...prev, enabled: !prev.enabled }));
    addLog(`Threat Protection CyberSec ${threatStats.enabled ? 'Disabled' : 'Enabled'}`, 'info');
  }, [threatStats.enabled, addLog]);

  const toggleKillSwitch = useCallback(() => {
    setKillSwitchEnabled(prev => !prev);
    addLog(`Kill Switch ${!killSwitchEnabled ? 'Enabled' : 'Disabled'}`, 'info');
  }, [killSwitchEnabled, addLog]);

  const toggleAutoConnect = useCallback(() => {
    setAutoConnectEnabled(prev => !prev);
  }, []);

  const toggleAppBypass = useCallback((appId: string) => {
    setSplitTunnelApps(prev => prev.map(app => app.id === appId ? { ...app, bypassed: !app.bypassed } : app));
  }, []);

  const addMeshnetDevice = useCallback((name: string, os: MeshnetDevice['os']) => {
    const newDev: MeshnetDevice = {
      id: `dev-${Date.now()}`,
      name,
      os,
      ip: `100.64.0.${Math.floor(Math.random() * 200 + 5)}`,
      isOnline: true,
      isThisDevice: false,
      routingEnabled: false,
      filesShared: 0,
    };
    setMeshnetDevices(prev => [...prev, newDev]);
    addLog(`New Meshnet peer connected: ${name} (${newDev.ip})`, 'success');
  }, [addLog]);

  const toggleMeshnetRouting = useCallback((deviceId: string) => {
    setMeshnetDevices(prev => prev.map(d => d.id === deviceId ? { ...d, routingEnabled: !d.routingEnabled } : d));
  }, []);

  const addSpeedTestResult = useCallback((result: SpeedTestResult) => {
    setSpeedTestHistory(prev => [result, ...prev]);
  }, []);

  const clearLogs = useCallback(() => {
    setConnectionLogs([]);
  }, []);

  return (
    <VpnContext.Provider
      value={{
        status,
        servers,
        currentServer,
        userRealIp,
        activeIp,
        protocol,
        telemetry,
        connectionTime,
        connectionLogs,
        threatStats,
        meshnetDevices,
        speedTestHistory,
        splitTunnelApps,
        dnsConfig,
        killSwitchEnabled,
        autoConnectEnabled,
        activeTab,
        tabHistory,
        canGoBack,
        isQuickConnecting,
        hasVpnPermission,
        isPermissionModalOpen,
        connectVpn,
        disconnectVpn,
        pauseVpn,
        resumeVpn,
        selectServer,
        toggleFavorite,
        addCustomServer,
        setProtocol,
        toggleThreatProtection,
        toggleKillSwitch,
        toggleAutoConnect,
        toggleAppBypass,
        setDnsConfig,
        addMeshnetDevice,
        toggleMeshnetRouting,
        addSpeedTestResult,
        setActiveTab,
        goBack,
        grantVpnPermission,
        closePermissionModal,
        requestVpnPermission,
        clearLogs,
      }}
    >
      {children}
    </VpnContext.Provider>
  );
};

export const useVpn = () => {
  const context = useContext(VpnContext);
  if (!context) {
    throw new Error('useVpn must be used within a VpnProvider');
  }
  return context;
};
