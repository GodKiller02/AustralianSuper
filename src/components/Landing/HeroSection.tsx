import * as React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './HeroSection.scss';

export interface IHeroSectionProps {
  onGetStarted: () => void;
}

export const HeroSection: React.FC<IHeroSectionProps> = ({ onGetStarted }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <motion.section
      className="hero-section"
      style={{ y, opacity }}
    >
      <div className="hero-content">
        <motion.div
          className="hero-badge"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 20,
            delay: 0.2,
          }}
        >
          🎯 Your Future, Secured
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Welcome to{' '}
          <motion.span
            className="highlight"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
          >
            Australian Super
          </motion.span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Connect, Learn, and Grow with Australia's Leading Super Fund.
          Your knowledge hub for retirement planning and financial wellbeing.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <motion.button
            className="btn-primary"
            onClick={onGetStarted}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 20px 50px rgba(0, 102, 204, 0.4)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            Get Started
          </motion.button>

          <motion.button
            className="btn-secondary"
            whileHover={{
              scale: 1.05,
              boxShadow: '0 20px 50px rgba(0, 163, 224, 0.3)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            Learn More
          </motion.button>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="stat-item">
            <motion.h3
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.2, type: 'spring' }}
            >
              2.3M+
            </motion.h3>
            <p>Members</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <motion.h3
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.3, type: 'spring' }}
            >
              $250B+
            </motion.h3>
            <p>Funds Under Management</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <motion.h3
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.4, type: 'spring' }}
            >
              25+
            </motion.h3>
            <p>Years of Excellence</p>
          </div>
        </motion.div>
      </div>

      <div className="hero-decoration">
        <motion.div
          className="floating-shape shape-1"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="floating-shape shape-2"
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="floating-shape shape-3"
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    </motion.section>
  );
};
