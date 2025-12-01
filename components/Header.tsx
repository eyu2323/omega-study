import React from 'react';
import ThemeToggle from './ThemeToggle';
import MenuIcon from './icons/MenuIcon';

interface HeaderProps {
  onMenuClick: () => void;
  isAuthenticated: boolean;
  onLoginClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, isAuthenticated, onLoginClick }) => {
  return (
    <header className="bg-white dark:bg-gray-800 py-4 shadow-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 sm:px-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 md:hidden"
            aria-label="Open sidebar"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
          <div className="text-left">
            <h1 className="text-xl font-extrabold text-gray-900 dark:text-gray-50 tracking-tight sm:text-2xl">
              Study Schedule Pro
            </h1>
            <p className="hidden sm:block mt-1 text-sm text-gray-600 dark:text-gray-400">
              Your AI-Powered Study Partner
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeToggle />
          {!isAuthenticated && (
             <button
              onClick={onLoginClick}
              className="px-3 sm:px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-600 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:ring-offset-gray-800 focus:ring-blue-500"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;