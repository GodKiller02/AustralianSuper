import * as React from 'react';
import { motion } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { Sidebar } from './Sidebar';
import { useAppSelector } from '../../store/hooks';
import './Layout.scss';

export interface ILayoutProps {
  children: React.ReactNode;
  onLoginClick?: () => void;
}

export const Layout: React.FC<ILayoutProps> = ({ children, onLoginClick }) => {
  const { isAuthenticated } = useAppSelector(state => state.auth);
  const [sidebarOpen, setSidebarOpen] = React.useState(isAuthenticated);

  React.useEffect(() => {
    setSidebarOpen(isAuthenticated);
  }, [isAuthenticated]);

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="app-layout">
      <Header onLoginClick={onLoginClick} onMenuToggle={handleMenuToggle} />
      
      <div className="layout-body">
        {isAuthenticated && (
          <Sidebar isOpen={sidebarOpen} />
        )}
        
        <motion.main
          className={`main-content ${isAuthenticated ? 'with-sidebar' : ''} ${sidebarOpen ? 'sidebar-open' : ''}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.main>
      </div>

      <Footer />
    </div>
  );
};
