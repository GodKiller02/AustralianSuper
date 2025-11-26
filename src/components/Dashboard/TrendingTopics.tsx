import * as React from 'react';
import { motion } from 'framer-motion';
import { FaFire, FaTrendingUp } from 'react-icons/fa';
import { useAppSelector } from '../../store/hooks';
import './TrendingTopics.scss';

export const TrendingTopics: React.FC = () => {
  const { trending } = useAppSelector(state => state.knowledge);

  return (
    <motion.div
      className="trending-topics"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div className="trending-header">
        <FaFire className="fire-icon" />
        <h4>Trending Topics</h4>
      </div>

      <div className="trending-list">
        {trending.map((topic, index) => (
          <motion.div
            key={index}
            className="trending-item"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            whileHover={{
              scale: 1.05,
              x: 10,
              backgroundColor: 'rgba(0, 102, 204, 0.05)',
            }}
          >
            <div className="trending-number">{index + 1}</div>
            <div className="trending-content">
              <h5>{topic}</h5>
              <span className="trending-posts">
                {Math.floor(Math.random() * 100) + 10} posts
              </span>
            </div>
            <FaTrendingUp className="trending-icon" />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="trending-footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <a href="#">View all topics →</a>
      </motion.div>
    </motion.div>
  );
};
