import React from 'react';
import { Shield, ShieldAlert, Share2, Activity, Settings, Server } from 'lucide-react';
import { useVpn } from '../../context/VpnContext';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, status } = useVpn();

  const isConnected = status === 'connected';

  const navItems = [
    { id: 'home', label: 'Quick Connect', icon: Shield, badge: isConnected ? 'ON' : undefined },
    { id: 'servers', label: 'All Servers', icon: Server },
    { id: 'threat', label: 'Protection', icon: ShieldAlert },
    { id: 'meshnet', label: 'Meshnet', icon: Share2 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-full bg-[#070D1B]/95 backdrop-blur-xl border-t border-slate-800/80 px-2 py-2 flex items-center justify-around z-40 relative">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-200 cursor-pointer ${
              isActive
                ? 'text-nordic-cyan scale-105'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className="relative">
              <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
              {item.badge && (
                <span className="absolute -top-1.5 -right-2 px-1 py-0.2 text-[8px] font-black bg-nordic-teal text-slate-950 rounded-full leading-tight animate-pulse">
                  {item.badge}
                </span>
              )}
            </div>
            <span className={`text-[10px] mt-1 font-medium tracking-tight ${isActive ? 'font-bold text-white' : ''}`}>
              {item.label}
            </span>
            {isActive && (
              <span className="absolute bottom-0 w-6 h-0.5 bg-gradient-to-r from-nordic-cyan to-nordic-blue rounded-full shadow-neon-cyan"></span>
            )}
          </button>
        );
      })}
    </div>
  );
};
