import * as React from 'react';
import { motion } from 'framer-motion';
import './Button3D.scss';

export interface IButton3DProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  className?: string;
}

export const Button3D: React.FC<IButton3DProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  className = '',
}) => {
  return (
    <motion.button
      className={`button-3d ${variant} ${size} ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={
        !disabled
          ? {
              y: -5,
              boxShadow: '0 15px 40px rgba(0, 0, 0, 0.3)',
              scale: 1.05,
            }
          : {}
      }
      whileTap={
        !disabled
          ? {
              y: 0,
              scale: 0.98,
              boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
            }
          : {}
      }
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
      }}
    >
      <span className="button-3d-content">{children}</span>
      <span className="button-3d-shadow" />
    </motion.button>
  );
};
