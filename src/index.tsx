import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { App } from './App';
import './styles/global.scss';

const rootElement = document.getElementById('root');

if (rootElement) {
  ReactDOM.render(
    <React.StrictMode>
      <App
        description="Australian Super Portal"
        enableAnimations={true}
        apiEndpoint=""
        context={null}
        isDarkTheme={false}
        hasTeamsContext={false}
      />
    </React.StrictMode>,
    rootElement
  );
}
