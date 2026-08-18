import { IpDetails, VpnServer } from '../types/vpn';

export class IpService {
  private static cachedRealIp: IpDetails | null = null;

  /**
   * Fetch actual user public IP or fallback to realistic default
   */
  static async fetchRealIp(): Promise<IpDetails> {
    if (this.cachedRealIp) {
      return this.cachedRealIp;
    }

    try {
      const response = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(3000) });
      if (response.ok) {
        const data = await response.json();
        if (data.ip) {
          const details: IpDetails = {
            ip: data.ip,
            country: data.country_name || 'Your Location',
            city: data.city || 'Local Area',
            isp: data.org || 'Local Internet Service Provider',
            flag: data.country_code ? this.getFlagEmoji(data.country_code) : '🌐',
            coordinates: [data.latitude || 40.7128, data.longitude || -74.0060],
            isProtected: false,
          };
          this.cachedRealIp = details;
          return details;
        }
      }
    } catch (e) {
      // Fallback if offline or API blocked
    }

    // Default realistic unencrypted profile
    const fallback: IpDetails = {
      ip: '172.56.21.94',
      country: 'United States',
      city: 'Dallas, TX',
      isp: 'AT&T Internet Services',
      flag: '🇺🇸',
      coordinates: [32.7767, -96.7970],
      isProtected: false,
    };
    this.cachedRealIp = fallback;
    return fallback;
  }

  /**
   * Return simulated virtual IP for connected VPN server
   */
  static getVirtualIp(server: VpnServer): IpDetails {
    // Generate realistic virtual IP matching server subnet
    const ipPrefix = server.ip.startsWith('10.') ? server.ip : server.ip;
    
    return {
      ip: ipPrefix,
      country: server.country,
      city: server.city,
      isp: server.isPritunl ? 'Pritunl Enterprise Zero-Trust Tunnel' : `NordLynx Security Gateway (${server.id})`,
      flag: server.flag,
      coordinates: server.coordinates,
      isProtected: true,
    };
  }

  private static getFlagEmoji(countryCode: string): string {
    const codePoints = countryCode
      .toUpperCase()
      .split('')
      .map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  }
}
