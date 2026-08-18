import React from 'react';
import { VpnProvider, useVpn } from './context/VpnContext';
import { AndroidFrame } from './components/layout/AndroidFrame';
import { HomeScreen } from './components/screens/HomeScreen';
import { MapScreen } from './components/screens/MapScreen';
import { ServersScreen } from './components/screens/ServersScreen';
import { ThreatProtectionScreen } from './components/screens/ThreatProtectionScreen';
import { MeshnetScreen } from './components/screens/MeshnetScreen';
import { SpeedTestScreen } from './components/screens/SpeedTestScreen';
import { LogsScreen } from './components/screens/LogsScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { VpnPermissionModal } from './components/modals/VpnPermissionModal';

const MainViewport: React.FC = () => {
  const { 
    activeTab, 
    isPermissionModalOpen, 
    closePermissionModal, 
    grantVpnPermission 
  } = useVpn();

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
      case 'map':
        return <MapScreen />;
      case 'servers':
        return <ServersScreen />;
      case 'threat':
        return <ThreatProtectionScreen />;
      case 'meshnet':
        return <MeshnetScreen />;
      case 'speedtest':
        return <SpeedTestScreen />;
      case 'logs':
        return <LogsScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <>
      {renderScreen()}

      {/* Android System VPN Permission Modal */}
      <VpnPermissionModal
        isOpen={isPermissionModalOpen}
        onClose={closePermissionModal}
        onAllow={grantVpnPermission}
      />
    </>
  );
};

export function App() {
  return (
    <VpnProvider>
      <AndroidFrame>
        <MainViewport />
      </AndroidFrame>
    </VpnProvider>
  );
}

export default App;
