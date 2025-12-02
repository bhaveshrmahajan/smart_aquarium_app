import React from 'react';
import { motion } from 'framer-motion';
import './DeviceCard.css';

const DeviceCard = ({ title, icon: Icon, isOn, onToggle, color = '#3b82f6' }) => {
  return (
    <motion.div 
      className={`device-card ${isOn ? 'active' : ''}`}
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      style={{ '--active-color': color }}
    >
      <div className="card-header">
        <div className={`icon-container ${isOn ? 'glow' : ''}`}>
          <Icon size={32} color={isOn ? '#fff' : '#94a3b8'} />
        </div>
        <div className="status-indicator">
          <div className={`indicator-dot ${isOn ? 'active' : ''}`} />
        </div>
      </div>
      <div className="card-info">
        <h3>{title}</h3>
        <span className="status-text">{isOn ? 'ON' : 'OFF'}</span>
      </div>
    </motion.div>
  );
};

export default DeviceCard;
