export type VpnStatus = 'disconnected' | 'connecting' | 'connected' | 'disconnecting' | 'paused';

export type VpnProtocol = 'nordlynx' | 'wireguard' | 'openvpn-udp' | 'openvpn-tcp' | 'ikev2' | 'stealth';

export type ServerSpecialty = 'standard' | 'double-vpn' | 'p2p' | 'onion' | 'obfuscated' | 'dedicated' | 'pritunl';

export interface VpnServer {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  city: string;
  flag: string;
  ip: string;
  latency: number; // in ms
  load: number; // 0 - 100%
  specialty: ServerSpecialty;
  secondHop?: {
    country: string;
    city: string;
    flag: string;
  };
  coordinates: [number, number]; // [lat, lng]
  protocols: VpnProtocol[];
  isFavorite?: boolean;
  isPritunl?: boolean;
  pritunlOrg?: string;
  pritunlServerId?: string;
}

export interface IpDetails {
  ip: string;
  country: string;
  city: string;
  isp: string;
  flag: string;
  coordinates: [number, number];
  isProtected: boolean;
}

export interface TrafficTelemetry {
  downloadSpeed: number; // in KB/s or MB/s
  uploadSpeed: number; // in KB/s or MB/s
  totalDownloaded: number; // in bytes
  totalUploaded: number; // in bytes
  downloadHistory: number[];
  uploadHistory: number[];
  ping: number;
}

export interface ConnectionLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'success' | 'debug';
  message: string;
}

export interface ThreatStats {
  enabled: boolean;
  adsBlocked: number;
  trackersBlocked: number;
  maliciousDomainsBlocked: number;
  dataSavedMb: number;
  darkWebMonitored: boolean;
}

export interface DarkWebBreach {
  id: string;
  service: string;
  date: string;
  compromisedData: string[];
  severity: 'high' | 'medium' | 'low';
  description: string;
}

export interface MeshnetDevice {
  id: string;
  name: string;
  os: 'android' | 'windows' | 'macos' | 'linux' | 'ios';
  ip: string;
  isOnline: boolean;
  isThisDevice: boolean;
  routingEnabled: boolean;
  filesShared: number;
}

export interface SpeedTestResult {
  id: string;
  timestamp: string;
  downloadMbps: number;
  uploadMbps: number;
  pingMs: number;
  jitterMs: number;
  server: string;
}

export interface SplitTunnelApp {
  id: string;
  name: string;
  packageName: string;
  icon: string;
  category: string;
  bypassed: boolean;
}

export interface DnsConfig {
  mode: 'nordlynx' | 'cloudflare' | 'adguard' | 'google' | 'custom';
  customIp?: string;
}
