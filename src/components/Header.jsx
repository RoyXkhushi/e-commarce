import { SignedIn, SignedOut, UserButton, SignInButton, SignUpButton } from '@clerk/clerk-react';
import { ShoppingCart, LayoutDashboard, Home as HomeIcon } from 'lucide-react';
import { Button } from './ui/Btn.jsx'; // Corrected import path

// Header component with conditional rendering based on authentication state.
const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md dark:bg-gray-950/80">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center space-x-2 font-bold text-xl text-gray-900 dark:text-gray-50">
          <span className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">E-Com</span>
        </a>
        <div className="flex items-center space-x-4">
          <SignedIn>
            {/* Navigation links for signed-in users */}
            <nav className="flex items-center space-x-2 sm:space-x-4">
              <a href="/" className="flex items-center space-x-1 text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400">
                <HomeIcon size={16} />
                <span className="hidden sm:inline">Home</span>
              </a>
              <a href="/cart" className="flex items-center space-x-1 text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400">
                <ShoppingCart size={16} />
                <span className="hidden sm:inline">Cart</span>
              </a>
              <a href="/dashboard" className="flex items-center space-x-1 text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400">
                <LayoutDashboard size={16} />
                <span className="hidden sm:inline">Dashboard</span>
              </a>
            </nav>
            {/* UserButton from Clerk for profile management */}
            <UserButton afterSignOutUrl="/sign-in" />
          </SignedIn>

          <SignedOut>
            {/* Buttons for signed-out users to sign in or sign up */}
            <div className="flex items-center space-x-2">
              <SignInButton mode="modal">
                <Button variant="outline">Sign In</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button>Sign Up</Button>
              </SignUpButton>
            </div>
          </SignedOut>
        </div>
      </div>
    </header>
  );
};

export default Header;
