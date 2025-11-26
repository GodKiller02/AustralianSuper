import * as React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCube, EffectCards, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/effect-cards';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './Carousel3D.scss';

export interface ICarousel3DProps {
  items: {
    id: string;
    title: string;
    image?: string;
    description?: string;
    link?: string;
  }[];
  effect?: 'cube' | 'cards' | 'coverflow';
}

export const Carousel3D: React.FC<ICarousel3DProps> = ({ items, effect = 'cards' }) => {
  return (
    <div className="carousel-3d">
      {effect === 'cube' && (
        <Swiper
          effect={'cube'}
          grabCursor={true}
          cubeEffect={{
            shadow: true,
            slideShadows: true,
            shadowOffset: 20,
            shadowScale: 0.94,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[EffectCube, Pagination, Navigation]}
          className="cube-carousel"
        >
          {items.map((item) => (
            <SwiperSlide key={item.id}>
              <motion.div
                className="carousel-item"
                whileHover={{ scale: 1.02 }}
              >
                {item.image && (
                  <div className="item-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                )}
                <div className="item-content">
                  <h3>{item.title}</h3>
                  {item.description && <p>{item.description}</p>}
                  {item.link && (
                    <motion.a
                      href={item.link}
                      className="item-link"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Details →
                    </motion.a>
                  )}
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      {effect === 'cards' && (
        <Swiper
          effect={'cards'}
          grabCursor={true}
          modules={[EffectCards, Pagination]}
          pagination={{
            clickable: true,
          }}
          className="cards-carousel"
        >
          {items.map((item) => (
            <SwiperSlide key={item.id}>
              <motion.div
                className="carousel-item"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, rotateZ: 2 }}
              >
                {item.image && (
                  <div className="item-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                )}
                <div className="item-content">
                  <h3>{item.title}</h3>
                  {item.description && <p>{item.description}</p>}
                  {item.link && (
                    <motion.a
                      href={item.link}
                      className="item-link"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Details →
                    </motion.a>
                  )}
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
};
