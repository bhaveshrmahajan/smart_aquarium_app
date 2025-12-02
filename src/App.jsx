import React, { useState, useEffect } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import 'regenerator-runtime/runtime';
import { Lightbulb, Sun, Droplets, Wind, Zap, Settings, X, Save } from 'lucide-react';
import DeviceCard from './components/DeviceCard';
import VoiceAssistant from './components/VoiceAssistant';
import './App.css';

// Default configuration
const DEFAULT_BASE_URL = 'http://192.168.4.1';

const getDeviceConfig = (baseUrl) => ({
  light: { on: `${baseUrl}/light/on`, off: `${baseUrl}/light/off` },
  backlight: { on: `${baseUrl}/backlight/on`, off: `${baseUrl}/backlight/off` },
  pump: { on: `${baseUrl}/pump/on`, off: `${baseUrl}/pump/off` },
  air: { on: `${baseUrl}/air/on`, off: `${baseUrl}/air/off` },
  autoMode: { on: `${baseUrl}/auto/on`, off: `${baseUrl}/auto/off` }
});

function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [baseUrl, setBaseUrl] = useState(() => localStorage.getItem('aquarium_base_url') || DEFAULT_BASE_URL);
  const [tempUrl, setTempUrl] = useState(baseUrl);

  const [devices, setDevices] = useState({
    light: false,
    backlight: false,
    pump: false,
    air: false,
    autoMode: false
  });

  const triggerDeviceUrl = (device, state) => {
    const config = getDeviceConfig(baseUrl);
    const url = state ? config[device]?.on : config[device]?.off;
    if (url) {
      console.log(`Sending command to ${device}: ${state ? 'ON' : 'OFF'} -> ${url}`);
      fetch(url, { mode: 'no-cors' })
        .catch(err => console.error(`Failed to control ${device}:`, err));
    }
  };

  const saveSettings = () => {
    let url = tempUrl.trim();
    // Remove trailing slash if present
    if (url.endsWith('/')) {
      url = url.slice(0, -1);
    }
    // Add http:// if missing
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'http://' + url;
    }
    
    setBaseUrl(url);
    localStorage.setItem('aquarium_base_url', url);
    setIsSettingsOpen(false);
  };

  const toggleDevice = (device) => {
    const newState = !devices[device];
    setDevices(prev => ({
      ...prev,
      [device]: newState
    }));
    triggerDeviceUrl(device, newState);
  };

  const handleVoiceCommand = (device, state) => {
    if (device === 'all') {
      // Turn all devices on or off
      const newDevices = { ...devices };
      ['light', 'backlight', 'pump', 'air'].forEach(d => {
        newDevices[d] = state;
        triggerDeviceUrl(d, state);
      });
      // Don't change auto mode when turning all on/off
      newDevices.autoMode = false;
      setDevices(newDevices);
    } else if (devices.hasOwnProperty(device)) {
      setDevices(prev => ({
        ...prev,
        [device]: state
      }));
      triggerDeviceUrl(device, state);
    }
  };

  // Handle Deep Links (e.g., aquarium://light/on)
  useEffect(() => {
    CapacitorApp.addListener('appUrlOpen', data => {
      try {
        const url = new URL(data.url);
        if (url.protocol.includes('aquarium')) {
          // Format: aquarium://device/state
          // host = device (light)
          // pathname = /state (/on)
          const device = url.host;
          const stateStr = url.pathname.replace('/', ''); // "on" or "off"
          
          console.log(`Deep link received: ${device} -> ${stateStr}`);
          
          const state = stateStr === 'on';
          
          if (device === 'all' || devices.hasOwnProperty(device)) {
             handleVoiceCommand(device, state);
          }
        }
      } catch (e) {
        console.error('Deep link error:', e);
      }
    });
  }, [devices]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>HRISHI Aquarium</h1>
        <button className="menu-btn" onClick={() => {
          setTempUrl(baseUrl);
          setIsSettingsOpen(true);
        }}>
          <Settings size={24} color="#fff" />
        </button>
      </header>

      {/* Settings Modal */}
      {isSettingsOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Configuration</h2>
              <button className="close-btn" onClick={() => setIsSettingsOpen(false)}>
                <X size={24} />
              </button>
            </div>
            
            <div className="input-group">
              <label>Device Base URL (IP)</label>
              <input 
                type="text" 
                value={tempUrl}
                onChange={(e) => setTempUrl(e.target.value)}
                placeholder="http://192.168.4.1"
              />
              <p className="help-text">Enter the IP address of your controller</p>
            </div>

            <button className="save-btn" onClick={saveSettings}>
              <Save size={20} />
              <span>Save Configuration</span>
            </button>
          </div>
        </div>
      )}

      <div className="voice-section">
        <VoiceAssistant onCommand={handleVoiceCommand} />
      </div>

      <div className="devices-grid">
        <DeviceCard 
          title="LIGHT" 
          icon={Lightbulb} 
          isOn={devices.light} 
          onToggle={() => toggleDevice('light')}
          color="#fbbf24"
        />
        <DeviceCard 
          title="BACKLIGHT" 
          icon={Sun} 
          isOn={devices.backlight} 
          onToggle={() => toggleDevice('backlight')}
          color="#f472b6"
        />
        <DeviceCard 
          title="PUMP" 
          icon={Droplets} 
          isOn={devices.pump} 
          onToggle={() => toggleDevice('pump')}
          color="#3b82f6"
        />
        <DeviceCard 
          title="AIR" 
          icon={Wind} 
          isOn={devices.air} 
          onToggle={() => toggleDevice('air')}
          color="#22c55e"
        />
      </div>

      <div className="auto-mode-section">
        <button 
          className={`auto-mode-btn ${devices.autoMode ? 'active' : ''}`}
          onClick={() => toggleDevice('autoMode')}
        >
          <Zap size={20} />
          <span>AUTO MODE</span>
        </button>
      </div>
    </div>
  );
}

export default App;
