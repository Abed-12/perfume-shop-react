import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import './i18n/i18n';
import { Provider } from 'react-redux';
import store from './redux/store';
import { BrandingProvider } from './branding/BrandingContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrandingProvider>
        <App />
      </BrandingProvider>
    </Provider>
  </React.StrictMode>
);
