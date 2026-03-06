import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { TransactionProvider } from './context/TransactionContext';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <TransactionProvider>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#161e2d',
                color: '#e8eaee',
                border: '1px solid #252f3f',
                fontFamily: '"DM Sans", sans-serif',
              },
              success: { iconTheme: { primary: '#10b981', secondary: '#161e2d' } },
              error: { iconTheme: { primary: '#f43f5e', secondary: '#161e2d' } },
            }}
          />
        </TransactionProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
