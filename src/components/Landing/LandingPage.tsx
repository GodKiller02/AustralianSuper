import * as React from 'react';
import { motion } from 'framer-motion';
import { HeroSection } from './HeroSection';
import { FeaturesCarousel } from '../Shared/FeaturesCarousel';
import './LandingPage.scss';

export interface ILandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<ILandingPageProps> = ({ onGetStarted }) => {
  return (
    <motion.div
      className="landing-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection onGetStarted={onGetStarted} />
      
      <motion.section
        className="features-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="section-header">
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Everything You Need in One Place
          </motion.h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Discover powerful features designed to help you achieve your retirement goals
          </motion.p>
        </div>
        
        <FeaturesCarousel />
      </motion.section>

      <motion.section
        className="cta-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="cta-content"
          initial={{ scale: 0.9, y: 30 }}
          whileInView={{ scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          <h2>Ready to Take Control of Your Future?</h2>
          <p>Join thousands of members who trust Australian Super for their retirement journey</p>
          <motion.button
            className="cta-button"
            onClick={onGetStarted}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 25px 60px rgba(255, 184, 28, 0.4)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </motion.section>
    </motion.div>
  );
};
