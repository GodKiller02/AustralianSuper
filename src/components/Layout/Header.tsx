import * as React from 'react';
import { motion } from 'framer-motion';
import { FaBell, FaSearch, FaUserCircle, FaBars } from 'react-icons/fa';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { logout } from '../../store/slices/authSlice';
import './Header.scss';

export interface IHeaderProps {
  onLoginClick?: () => void;
  onMenuToggle?: () => void;
}

export const Header: React.FC<IHeaderProps> = ({ onLoginClick, onMenuToggle }) => {
  const { isAuthenticated, user } = useAppSelector(state => state.auth);
  const { notifications } = useAppSelector(state => state.user);
  const dispatch = useAppDispatch();
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <motion.header
      className="app-header"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="header-container">
        <div className="header-left">
          {isAuthenticated && (
            <motion.button
              className="menu-toggle"
              onClick={onMenuToggle}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaBars />
            </motion.button>
          )}
          <motion.div
            className="logo"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="logo-icon">AS</div>
            <span className="logo-text">Australian Super</span>
          </motion.div>
        </div>

        {isAuthenticated && (
          <div className="header-center">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search knowledge base..."
                className="search-input"
              />
            </div>
          </div>
        )}

        <div className="header-right">
          {isAuthenticated ? (
            <>
              <motion.div
                className="notification-icon"
                whileHover={{ scale: 1.1, rotate: 15 }}
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <FaBell />
                {unreadCount > 0 && (
                  <motion.span
                    className="notification-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring' }}
                  >
                    {unreadCount}
                  </motion.span>
                )}
              </motion.div>

              {showNotifications && (
                <motion.div
                  className="notifications-dropdown"
                  initial={{ opacity: 0, y: -20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.9 }}
                >
                  <div className="notifications-header">
                    <h4>Notifications</h4>
                    <span className="notifications-count">{unreadCount} new</span>
                  </div>
                  <div className="notifications-list">
                    {notifications.slice(0, 5).map(notif => (
                      <div key={notif.id} className={`notification-item ${notif.read ? 'read' : ''}`}>
                        <p>{notif.message}</p>
                        <span className="notification-time">
                          {new Date(notif.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="notifications-footer">
                    <a href="#">View all notifications</a>
                  </div>
                </motion.div>
              )}

              <div className="user-profile" onClick={() => setShowProfileMenu(!showProfileMenu)}>
                {user?.avatar ? (
                  <motion.img
                    src={user.avatar}
                    alt={user.name}
                    className="user-avatar"
                    whileHover={{ scale: 1.1 }}
                  />
                ) : (
                  <motion.div
                    className="user-avatar-placeholder"
                    whileHover={{ scale: 1.1 }}
                  >
                    <FaUserCircle />
                  </motion.div>
                )}
                <span className="user-name">{user?.name}</span>

                {showProfileMenu && (
                  <motion.div
                    className="profile-dropdown"
                    initial={{ opacity: 0, y: -20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                  >
                    <div className="profile-menu-header">
                      <p className="profile-name">{user?.name}</p>
                      <p className="profile-email">{user?.email}</p>
                    </div>
                    <div className="profile-menu-items">
                      <a href="#" className="profile-menu-item">My Profile</a>
                      <a href="#" className="profile-menu-item">Settings</a>
                      <a href="#" className="profile-menu-item">Help</a>
                      <div className="profile-menu-divider"></div>
                      <button onClick={handleLogout} className="profile-menu-item logout">
                        Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </>
          ) : (
            <motion.button
              className="login-button"
              onClick={onLoginClick}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0, 102, 204, 0.3)' }}
              whileTap={{ scale: 0.98 }}
            >
              Login
            </motion.button>
          )}
        </div>
      </div>
    </motion.header>
  );
};
