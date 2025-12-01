import React from 'react';
import Loader from './Loader';

interface GeneratedContentProps {
  title: string;
  isLoading: boolean;
  error: string | null;
  children: React.ReactNode;
}

const GeneratedContent: React.FC<GeneratedContentProps> = ({ title, isLoading, error, children }) => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 border border-gray-200 dark:border-gray-700 min-h-[300px]">
      <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-50">{title}</h3>
      {isLoading && <div className="flex justify-center items-center h-full"><Loader /></div>}
      {error && <div className="text-red-500 bg-red-100 dark:text-red-400 dark:bg-red-900/20 p-4 rounded-md">{error}</div>}
      {!isLoading && !error && (
        <div className="prose prose-gray dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
          {children ? children : <p>Your generated content will appear here.</p>}
        </div>
      )}
    </div>
  );
};

export default GeneratedContent;