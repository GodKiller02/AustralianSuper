import * as React from 'react';
import { motion } from 'framer-motion';
import { FaUserCircle, FaChartLine } from 'react-icons/fa';
import { useAppSelector } from '../../store/hooks';
import './ProfileCard.scss';

export const ProfileCard: React.FC = () => {
  const { user } = useAppSelector(state => state.auth);
  const { stats } = useAppSelector(state => state.user);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <motion.div
      className="profile-card"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      whileHover={{
        y: -5,
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)',
      }}
    >
      <div className="profile-header">
        <motion.div
          className="profile-avatar"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} />
          ) : (
            <FaUserCircle />
          )}
        </motion.div>
        <h3 className="profile-name">{user?.name}</h3>
        <p className="profile-role">{user?.role}</p>
        {user?.memberNumber && (
          <p className="profile-member">Member #{user.memberNumber}</p>
        )}
      </div>

      <div className="profile-stats">
        <div className="stat">
          <span className="stat-value">{stats.postsCount}</span>
          <span className="stat-label">Posts</span>
        </div>
        <div className="stat">
          <span className="stat-value">{stats.followersCount}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat">
          <span className="stat-value">{stats.followingCount}</span>
          <span className="stat-label">Following</span>
        </div>
      </div>

      <motion.button
        className="view-profile-button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        View Full Profile
      </motion.button>
    </motion.div>
  );
};

export const QuickStatsCard: React.FC = () => {
  const { stats } = useAppSelector(state => state.user);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <motion.div
      className="quick-stats-card"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 }}
    >
      <h4>Quick Stats</h4>
      
      <motion.div
        className="stat-item balance"
        whileHover={{ scale: 1.02, x: 5 }}
      >
        <div className="stat-icon">💰</div>
        <div className="stat-content">
          <span className="stat-label">Balance</span>
          <span className="stat-value">{formatCurrency(stats.balance)}</span>
        </div>
      </motion.div>

      <motion.div
        className="stat-item contributions"
        whileHover={{ scale: 1.02, x: 5 }}
      >
        <div className="stat-icon">📈</div>
        <div className="stat-content">
          <span className="stat-label">Monthly Contribution</span>
          <span className="stat-value">{formatCurrency(stats.contributions)}</span>
        </div>
      </motion.div>

      <motion.div
        className="stat-item performance"
        whileHover={{ scale: 1.02, x: 5 }}
      >
        <div className="stat-icon">
          <FaChartLine />
        </div>
        <div className="stat-content">
          <span className="stat-label">Performance</span>
          <span className="stat-value positive">+{stats.performance}%</span>
        </div>
      </motion.div>
    </motion.div>
  );
};
