import { VpnServer } from '../types/vpn';

export interface PritunlImportResult {
  success: boolean;
  server?: VpnServer;
  error?: string;
}

export class PritunlParser {
  /**
   * Parse a pritunl:// URI or Pritunl Cloud JSON configuration
   * Example URI: pritunl://org_name@vpn.company.com:1194/profile_token_key
   */
  static parsePritunlUri(uri: string): PritunlImportResult {
    try {
      const cleanUri = uri.trim();
      if (!cleanUri) {
        return { success: false, error: 'URI cannot be empty' };
      }

      if (cleanUri.startsWith('pritunl://')) {
        const body = cleanUri.replace('pritunl://', '');
        // Handle format: org@hostname:port/token or base64 token
        let hostname = 'pritunl-node.custom.net';
        let orgName = 'Pritunl Enterprise';
        let serverName = 'Custom Pritunl Server';

        if (body.includes('@')) {
          const parts = body.split('@');
          orgName = decodeURIComponent(parts[0]);
          const hostPart = parts[1].split('/')[0];
          hostname = hostPart.split(':')[0];
        } else {
          serverName = `Pritunl Secure #${Math.floor(100 + Math.random() * 900)}`;
        }

        const newServer: VpnServer = {
          id: `pritunl-custom-${Date.now()}`,
          name: serverName,
          country: 'Custom Pritunl Cluster',
          countryCode: 'PR',
          city: hostname,
          flag: '🛡️',
          ip: hostname,
          latency: Math.floor(18 + Math.random() * 25),
          load: Math.floor(10 + Math.random() * 30),
          specialty: 'pritunl',
          isPritunl: true,
          pritunlOrg: orgName,
          coordinates: [37.7749, -122.4194],
          protocols: ['wireguard', 'openvpn-udp', 'openvpn-tcp'],
          isFavorite: true,
        };

        return { success: true, server: newServer };
      }

      // If user pasted raw JSON
      if (cleanUri.startsWith('{') && cleanUri.endsWith('}')) {
        const parsed = JSON.parse(cleanUri);
        const newServer: VpnServer = {
          id: `pritunl-json-${Date.now()}`,
          name: parsed.name || parsed.server_name || 'Pritunl Cluster',
          country: parsed.country || 'Pritunl Node',
          countryCode: 'PR',
          city: parsed.host || parsed.address || 'Custom Endpoint',
          flag: '🛡️',
          ip: parsed.ip || parsed.host || '10.8.0.1',
          latency: Math.floor(20 + Math.random() * 20),
          load: Math.floor(15 + Math.random() * 25),
          specialty: 'pritunl',
          isPritunl: true,
          pritunlOrg: parsed.org || 'Pritunl Admin',
          coordinates: [40.7128, -74.0060],
          protocols: ['wireguard', 'openvpn-udp'],
        };
        return { success: true, server: newServer };
      }

      return { success: false, error: 'Invalid Pritunl URI or JSON format. Must start with pritunl://' };
    } catch (e: any) {
      return { success: false, error: e.message || 'Failed to parse Pritunl profile' };
    }
  }

  /**
   * Parse raw OpenVPN (.ovpn) file contents
   */
  static parseOvpnFile(filename: string, content: string): PritunlImportResult {
    try {
      const lines = content.split('\n');
      let remoteHost = 'custom-ovpn.server.net';
      let proto = 'udp';
      let port = '1194';

      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith('remote ')) {
          const parts = trimmed.split(/\s+/);
          if (parts[1]) remoteHost = parts[1];
          if (parts[2]) port = parts[2];
        }
        if (trimmed.startsWith('proto ')) {
          const parts = trimmed.split(/\s+/);
          if (parts[1]) proto = parts[1].toLowerCase();
        }
      }

      const serverName = filename.replace(/\.ovpn$/i, '') || `OpenVPN ${remoteHost}`;

      const newServer: VpnServer = {
        id: `ovpn-${Date.now()}`,
        name: serverName,
        country: 'Imported Profile',
        countryCode: 'OV',
        city: `${remoteHost}:${port}`,
        flag: '📄',
        ip: remoteHost,
        latency: Math.floor(22 + Math.random() * 30),
        load: Math.floor(10 + Math.random() * 40),
        specialty: 'pritunl',
        isPritunl: true,
        pritunlOrg: 'OpenVPN Client Import',
        coordinates: [51.5074, -0.1278],
        protocols: proto.includes('tcp') ? ['openvpn-tcp'] : ['openvpn-udp'],
        isFavorite: true,
      };

      return { success: true, server: newServer };
    } catch (e: any) {
      return { success: false, error: 'Invalid .ovpn file contents' };
    }
  }
}
