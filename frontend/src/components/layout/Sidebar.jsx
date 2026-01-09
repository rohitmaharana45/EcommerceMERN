import { useState } from 'react';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose, children }) => {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <div className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <button className="sidebar-close" onClick={onClose}>
          ×
        </button>
        {children}
      </div>
    </>
  );
};

export default Sidebar;
