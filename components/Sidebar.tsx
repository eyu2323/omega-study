import React from 'react';
import { Subject } from '../types';
import CalendarIcon from './icons/CalendarIcon';
import StarIcon from './icons/StarIcon';
import HomeIcon from './icons/HomeIcon';
import CloseIcon from './icons/CloseIcon';
import LogOutIcon from './icons/LogOutIcon';

interface SidebarProps {
  subjects: Subject[];
  activeSubject: Subject | null;
  onSelectSubject: (subject: Subject) => void;
  username: string;
  currentView: 'home' | 'subjects' | 'schedule' | 'recommended';
  onViewChange: (view: 'home' | 'subjects' | 'schedule' | 'recommended') => void;
  isOpen: boolean;
  onClose: () => void;
  isAuthenticated: boolean;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ subjects, activeSubject, onSelectSubject, username, currentView, onViewChange, isOpen, onClose, isAuthenticated, onLogout }) => {
  return (
    <aside 
      className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 
        p-4 flex-shrink-0 flex flex-col transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}
    >
      <div className="flex justify-between items-center mb-4 md:hidden">
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200">Menu</h2>
        <button onClick={onClose} className="p-2" aria-label="Close sidebar">
          <CloseIcon className="h-6 w-6 text-gray-500 dark:text-gray-400" />
        </button>
      </div>

      <nav className="flex-grow flex flex-col space-y-2 overflow-y-auto">
        <button
          onClick={() => onViewChange('home')}
          className={`flex items-center p-3 rounded-lg text-left transition-colors w-full ${
            currentView === 'home'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-50'
          }`}
          aria-current={currentView === 'home' ? 'page' : undefined}
        >
          <HomeIcon className="h-6 w-6 mr-4 flex-shrink-0" />
          <span className="font-medium truncate">Home</span>
        </button>
        
        {isAuthenticated && (
          <>
            <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mt-4 mb-1 px-3 uppercase tracking-wider">Schedule</h2>
            <button
              onClick={() => onViewChange('schedule')}
              className={`flex items-center p-3 rounded-lg text-left transition-colors w-full ${
                currentView === 'schedule'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-50'
              }`}
              aria-current={currentView === 'schedule' ? 'page' : undefined}
            >
              <CalendarIcon className="h-6 w-6 mr-4 flex-shrink-0" />
              <span className="font-medium truncate">{username}'s Schedule</span>
            </button>
            <button
              onClick={() => onViewChange('recommended')}
              className={`flex items-center p-3 rounded-lg text-left transition-colors w-full ${
                currentView === 'recommended'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-50'
              }`}
              aria-current={currentView === 'recommended' ? 'page' : undefined}
            >
              <StarIcon className="h-6 w-6 mr-4 flex-shrink-0" />
              <span className="font-medium truncate">Recommended Schedule</span>
            </button>
          </>
        )}
      
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2 px-3 uppercase tracking-wider">Subjects</h2>
          <div className="flex flex-col space-y-2">
            {subjects.map((subject) => {
              const Icon = subject.icon;
              const isActive = currentView === 'subjects' && activeSubject?.name === subject.name;
              return (
                <button
                  key={subject.name}
                  onClick={() => onSelectSubject(subject)}
                  className={`flex items-center p-3 rounded-lg text-left transition-colors w-full ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-50'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="h-6 w-6 mr-4 flex-shrink-0" />
                  <span className="font-medium">{subject.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
      
      <div className="flex-shrink-0 mt-auto pt-4 space-y-4">
        {isAuthenticated && (
          <button
            onClick={onLogout}
            className="flex items-center p-3 rounded-lg text-left transition-colors w-full text-gray-600 dark:text-gray-300 hover:bg-red-500/10 dark:hover:bg-red-500/20 hover:text-red-600 dark:hover:text-red-400"
          >
            <LogOutIcon className="h-6 w-6 mr-4 flex-shrink-0" />
            <span className="font-medium">Logout</span>
          </button>
        )}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Developed by
          </p>
          <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
            Eyuel Zegeye Gemechu
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;