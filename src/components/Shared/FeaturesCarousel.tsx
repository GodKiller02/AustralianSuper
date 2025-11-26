import * as React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation, Autoplay } from 'swiper/modules';
import {
  FaChartLine,
  FaUserFriends,
  FaBook,
  FaShieldAlt,
  FaMobileAlt,
  FaCalculator,
} from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './FeaturesCarousel.scss';

export const FeaturesCarousel: React.FC = () => {
  const features = [
    {
      icon: FaChartLine,
      title: 'Track Performance',
      description: 'Monitor your super balance and investment performance in real-time with detailed analytics.',
      color: '#0066CC',
    },
    {
      icon: FaUserFriends,
      title: 'Community Hub',
      description: 'Connect with other members, share insights, and learn from experienced investors.',
      color: '#00A3E0',
    },
    {
      icon: FaBook,
      title: 'Knowledge Base',
      description: 'Access comprehensive resources, guides, and articles about retirement planning.',
      color: '#FFB81C',
    },
    {
      icon: FaShieldAlt,
      title: 'Secure & Protected',
      description: 'Bank-level security with multi-factor authentication to keep your information safe.',
      color: '#28A745',
    },
    {
      icon: FaMobileAlt,
      title: 'Mobile Ready',
      description: 'Access your account anywhere, anytime with our responsive mobile-first design.',
      color: '#6C757D',
    },
    {
      icon: FaCalculator,
      title: 'Smart Calculators',
      description: 'Plan your retirement with advanced calculators and personalized projections.',
      color: '#DC3545',
    },
  ];

  return (
    <div className="features-carousel">
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        coverflowEffect={{
          rotate: 15,
          stretch: 0,
          depth: 300,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
        className="swiper-container"
      >
        {features.map((feature, index) => (
          <SwiperSlide key={index}>
            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                y: -10,
                rotateY: 5,
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.2)',
              }}
            >
              <motion.div
                className="feature-icon"
                style={{ backgroundColor: feature.color }}
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <feature.icon />
              </motion.div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <motion.button
                className="learn-more"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More →
              </motion.button>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
