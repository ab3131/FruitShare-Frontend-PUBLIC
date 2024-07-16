import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

import { GoogleOAuthProvider } from '@react-oauth/google';

ReactDOM.createRoot(document.getElementById('root')).render(
  
    <GoogleOAuthProvider clientId="332943722824-73bhnp0fu9rm0ku8fnjpnqoit49o9544.apps.googleusercontent.com">
    <React.StrictMode>
            <App />
        </React.StrictMode>
    </GoogleOAuthProvider>
);

reportWebVitals();
