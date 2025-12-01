import React, { useState } from 'react';
import EmailIcon from './icons/EmailIcon';
import LockIcon from './icons/LockIcon';
import UserIcon from './icons/UserIcon';
import CloseIcon from './icons/CloseIcon';


interface AuthPageProps {
  onLogin: (username: string, isNewUser?: boolean) => void;
  onClose: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin, onClose }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoginMode) {
      if (!username.trim()) {
        alert("Please enter a username.");
        return;
      }
      onLogin(username, false);
    } else {
      if (!username.trim() || !email.trim()) {
        alert("Please fill out all fields.");
        return;
      }
      if (password !== confirmPassword) {
        alert("Passwords don't match!");
        return;
      }
      onLogin(username, true);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 mx-4"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          aria-label="Close authentication form"
        >
            <CloseIcon className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-gray-50 mb-6">
          {isLoginMode ? 'Login' : 'Sign Up'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          {isLoginMode ? (
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-transparent border-b border-gray-300 dark:border-gray-600 py-3 pl-10 text-gray-900 dark:text-gray-50 placeholder-gray-500 focus:outline-none focus:border-purple-500"
                placeholder="Enter your username"
                autoFocus
              />
            </div>
          ) : (
            <>
             <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-600 py-3 pl-10 text-gray-900 dark:text-gray-50 placeholder-gray-500 focus:outline-none focus:border-purple-500"
                  placeholder="Enter your username"
                  autoFocus
                />
              </div>
              <div className="relative">
                <EmailIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-600 py-3 pl-10 text-gray-900 dark:text-gray-50 placeholder-gray-500 focus:outline-none focus:border-purple-500"
                  placeholder="Enter your email"
                />
              </div>
            </>
          )}

          <div className="relative">
             <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
             <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-gray-300 dark:border-gray-600 py-3 pl-10 text-gray-900 dark:text-gray-50 placeholder-gray-500 focus:outline-none focus:border-purple-500"
              placeholder="Enter your password"
            />
          </div>
          
          {!isLoginMode && (
             <div className="relative">
              <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-transparent border-b border-gray-300 dark:border-gray-600 py-3 pl-10 text-gray-900 dark:text-gray-50 placeholder-gray-500 focus:outline-none focus:border-purple-500"
                placeholder="Confirm password"
              />
            </div>
          )}

          {isLoginMode && (
             <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2 text-gray-600 dark:text-gray-400 cursor-pointer">
                    <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500" />
                    Remember me
                </label>
                <a href="#" className="font-medium text-purple-600 hover:text-purple-500">Forgot password?</a>
             </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:ring-offset-gray-800 focus:ring-purple-500 transition-colors"
            >
              {isLoginMode ? 'Login Now' : 'Sign Up'}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-gray-600 dark:text-gray-400">
            {isLoginMode ? "Not a member? " : "Already have an account? "}
          </span>
          <button 
            onClick={() => setIsLoginMode(!isLoginMode)}
            className="font-medium text-purple-600 hover:text-purple-500"
          >
            {isLoginMode ? 'Signup Now' : 'Login'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;