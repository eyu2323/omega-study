import React, { useEffect } from 'react';

interface NotificationProps {
  message: string;
  onClose: () => void;
  type?: 'success' | 'error';
  title?: string;
}

const Notification: React.FC<NotificationProps> = ({ message, onClose, type = 'success', title }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000); // Auto-close after 5 seconds

    return () => clearTimeout(timer);
  }, [onClose]);

  const isError = type === 'error';

  const baseClasses = "fixed top-5 right-5 z-50 text-white p-4 rounded-lg shadow-xl animate-fade-in flex items-start gap-4 max-w-sm";
  const colorClasses = isError 
    ? "bg-red-500 dark:bg-red-600" 
    : "bg-green-500 dark:bg-green-600";
  
  const defaultTitle = isError ? "An Error Occurred" : "Success!";

  const Icon = isError ? (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  return (
    <div 
      className={`${baseClasses} ${colorClasses}`}
      role="alert"
    >
      <div className="flex-shrink-0 pt-1">
        {Icon}
      </div>
      <div className="flex-grow">
        <p className="font-bold">{title || defaultTitle}</p>
        <p className="text-sm">{message}</p>
      </div>
      <button 
        onClick={onClose} 
        className={`text-white hover:text-${isError ? 'red' : 'green'}-100 transition-colors flex-shrink-0`}
        aria-label="Close notification"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default Notification;