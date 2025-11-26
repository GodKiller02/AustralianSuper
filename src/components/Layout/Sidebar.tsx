import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaHome,
  FaNewspaper,
  FaFileAlt,
  FaUsers,
  FaQuestionCircle,
  FaChartLine,
  FaWallet,
  FaCog,
} from 'react-icons/fa';
import './Sidebar.scss';

export interface ISidebarProps {
  isOpen: boolean;
  onNavigate?: (view: string) => void;
}

export const Sidebar: React.FC<ISidebarProps> = ({ isOpen, onNavigate }) => {
  const [activeItem, setActiveItem] = React.useState('home');

  const menuItems = [
    { id: 'home', icon: FaHome, label: 'Home', badge: null },
    { id: 'news', icon: FaNewspaper, label: 'News & Updates', badge: 5 },
    { id: 'documents', icon: FaFileAlt, label: 'Documents', badge: null },
    { id: 'community', icon: FaUsers, label: 'Community', badge: null },
    { id: 'performance', icon: FaChartLine, label: 'Performance', badge: null },
    { id: 'balance', icon: FaWallet, label: 'My Balance', badge: null },
  ];

  const bottomItems = [
    { id: 'help', icon: FaQuestionCircle, label: 'Help & Support', badge: null },
    { id: 'settings', icon: FaCog, label: 'Settings', badge: null },
  ];

  const handleItemClick = (itemId: string) => {
    setActiveItem(itemId);
    if (onNavigate) {
      onNavigate(itemId);
    }
  };

  const sidebarVariants = {
    open: { x: 0, opacity: 1 },
    closed: { x: -280, opacity: 0 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          className="app-sidebar"
          initial="closed"
          animate="open"
          exit="closed"
          variants={sidebarVariants}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <div className="sidebar-content">
            <div className="sidebar-menu">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  className={`sidebar-item ${activeItem === item.id ? 'active' : ''}`}
                  onClick={() => handleItemClick(item.id)}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{
                    scale: 1.05,
                    x: 10,
                    transition: { type: 'spring', stiffness: 400 },
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="sidebar-item-icon">
                    <item.icon />
                  </div>
                  <span className="sidebar-item-label">{item.label}</span>
                  {item.badge && (
                    <motion.span
                      className="sidebar-item-badge"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.3 }}
                    >
                      {item.badge}
                    </motion.span>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="sidebar-divider"></div>

            <div className="sidebar-bottom">
              {bottomItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  className={`sidebar-item ${activeItem === item.id ? 'active' : ''}`}
                  onClick={() => handleItemClick(item.id)}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: (menuItems.length + index) * 0.05 }}
                  whileHover={{
                    scale: 1.05,
                    x: 10,
                    transition: { type: 'spring', stiffness: 400 },
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="sidebar-item-icon">
                    <item.icon />
                  </div>
                  <span className="sidebar-item-label">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            className="sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            onClick={() => handleItemClick('home')}
          />
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
