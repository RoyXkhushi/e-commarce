import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // Your main CSS file with Tailwind directives
import { ClerkProvider } from '@clerk/clerk-react';
import { ToastProvider } from './components/ui/use-toast.jsx'; // Import the new ToastProvider

// Get the Clerk publishable key from environment variables.
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error('Missing Publishable Key from .env.local file.');
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Wrap the entire application with ClerkProvider and ToastProvider. */}
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY}
      // Configure Clerk's routing behavior to use React Router's useNavigate hook.
      routerPush={(path) => window.history.pushState({}, '', path)}
      routerReplace={(path) => window.history.replaceState({}, '', path)}
    >
      <ToastProvider>
        <App />
      </ToastProvider>
    </ClerkProvider>
  </React.StrictMode>,
);
