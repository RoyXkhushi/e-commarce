import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { ClerkProvider, SignedIn, SignedOut, SignIn, SignUp } from '@clerk/clerk-react';
import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';
import Cart from './pages/Cart.jsx';
import Dashboard from './pages/Dashboard.jsx';
import SignInPage from './pages/SignInPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import { Button } from './components/ui/Btn.jsx';

// A custom component to protect routes. If a user is not signed in,
// it redirects them to the sign-in page.
const ProtectedRoute = ({ children }) => {
  return (
    <SignedIn>
      {children}
    </SignedIn>
  );
};

// Main App component that defines the routing.
function App() {
  const navigate = useNavigate();

  // Create a custom navigate function for Clerk to use with React Router.
  const navigateClerk = (to) => {
    navigate(to);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950">
      <Header />
      <main className="flex-1">
        <Routes>
          {/* Public Routes - Anyone can access these */}
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />

          {/* Protected Routes - Only signed-in users can access these */}
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

          {/* Fallback route for unauthenticated users trying to access protected content */}
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] px-4 text-center">
              <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">
                You must be signed in to view this page.
              </h1>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                Please sign in to continue your journey.
              </p>
              <div className="mt-6 flex space-x-4">
                <Button onClick={() => navigateClerk("/sign-in")} className="bg-blue-600 text-white hover:bg-blue-700">
                  Sign In
                </Button>
                <Button onClick={() => navigateClerk("/sign-up")} variant="outline">
                  Sign Up
                </Button>
              </div>
            </div>
          } />
        </Routes>
      </main>
    </div>
  );
}

// Root component that includes BrowserRouter and ClerkProvider for context.
// This is the one you will import in main.jsx.
const MainApp = () => {
  const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

  if (!PUBLISHABLE_KEY) {
    throw new Error("Missing Publishable Key");
  }

  return (
    <BrowserRouter>
      {/* ClerkProvider is now in main.jsx */}
      <App />
    </BrowserRouter>
  );
};

export default MainApp;
