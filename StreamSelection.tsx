import React from 'react';
import DnaIcon from './components/icons/DnaIcon';
import HistoryIcon from './components/icons/HistoryIcon';
import AtomIcon from './components/icons/AtomIcon';
import GeographyIcon from './components/icons/GeographyIcon';

interface StreamSelectionProps {
  onSelectStream: (stream: 'natural' | 'social') => void;
  username: string;
}

const StreamSelection: React.FC<StreamSelectionProps> = ({ onSelectStream, username }) => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center p-4 sm:p-8 animate-fade-in text-center">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-50">Welcome, {username}!</h1>
      <p className="mt-2 text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
        To personalize your experience, please select your field of study. This will tailor the subjects and content to your academic path.
      </p>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* Natural Science Card */}
        <button
          onClick={() => onSelectStream('natural')}
          className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 text-left transition-all transform hover:scale-105 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50"
        >
          <div className="flex items-center gap-4 mb-4">
            <DnaIcon className="h-10 w-10 text-blue-600 dark:text-blue-500" />
            <AtomIcon className="h-10 w-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Natural Science</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Focus on subjects like Biology, Chemistry, and Physics to explore the physical world.
          </p>
          <div className="mt-6 text-blue-600 dark:text-blue-500 font-semibold group-hover:underline">
            Choose this path &rarr;
          </div>
        </button>

        {/* Social Science Card */}
        <button
          onClick={() => onSelectStream('social')}
          className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 text-left transition-all transform hover:scale-105 hover:border-purple-500 dark:hover:border-purple-500 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-50"
        >
          <div className="flex items-center gap-4 mb-4">
             <HistoryIcon className="h-10 w-10 text-purple-600 dark:text-purple-500" />
             <GeographyIcon className="h-10 w-10 text-orange-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Social Science</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Dive into subjects like History, Geography, and Economics to understand human society.
          </p>
          <div className="mt-6 text-purple-600 dark:text-purple-500 font-semibold group-hover:underline">
            Choose this path &rarr;
          </div>
        </button>
      </div>
    </div>
  );
};

export default StreamSelection;
