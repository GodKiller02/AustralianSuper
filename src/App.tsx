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
  return (
    <Provider store={store}>
      <AppContent {...props} />
    </Provider>
  );
};
