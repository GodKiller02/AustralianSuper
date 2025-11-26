import * as React from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { Layout } from './components/Layout/Layout';
import { LandingPage } from './components/Landing/LandingPage';
import { Dashboard } from './components/Dashboard/Dashboard';
import { LoginModal } from './components/Auth/LoginModal';
import { useAppSelector } from './store/hooks';
import './styles/global.scss';

export interface IAppProps {
  description: string;
  enableAnimations: boolean;
  apiEndpoint: string;
  context: any;
  isDarkTheme: boolean;
  hasTeamsContext: boolean;
}

const AppContent: React.FC<IAppProps> = (props) => {
  const { isAuthenticated } = useAppSelector(state => state.auth);
  const [showLoginModal, setShowLoginModal] = React.useState(false);

  const handleLoginClick = () => {
    setShowLoginModal(true);
  };

  const handleLoginClose = () => {
    setShowLoginModal(false);
  };

  return (
    <>
      <Layout onLoginClick={handleLoginClick}>
        {isAuthenticated ? (
          <Dashboard />
        ) : (
          <LandingPage onGetStarted={handleLoginClick} />
        )}
      </Layout>

      <LoginModal 
        isOpen={showLoginModal} 
        onClose={handleLoginClose} 
      />
    </>
  );
};

export const App: React.FC<IAppProps> = (props) => {
  // Add root class for SharePoint overrides and SPA mode
  React.useEffect(() => {
    // Add class to body for SPA mode
    document.body.classList.add('spa-mode');
    
    // Add class to root web part container
    const rootElement = document.querySelector('[data-automation-id="CanvasControl"]');
    if (rootElement) {
      rootElement.classList.add('australianSuperPortalWebPart');
    }
    
    // Set viewport for mobile
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes';
      document.head.appendChild(meta);
    }
    
    // Cleanup on unmount
    return () => {
      document.body.classList.remove('spa-mode');
    };
  }, []);

  return (
    <Provider store={store}>
      <div className="australianSuperPortalWebPart">
        <AppContent {...props} />
      </div>
    </Provider>
  );
};
