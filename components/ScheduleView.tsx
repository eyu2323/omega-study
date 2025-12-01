import React, { useState, useEffect } from 'react';
import PlayIcon from './icons/PlayIcon';

type ScheduleData = {
  [key: string]: string;
};

interface ScheduleViewProps {
  onItemClick: (text: string) => void;
}

const ScheduleView: React.FC<ScheduleViewProps> = ({ onItemClick }) => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const timeSlots = ['Morning', 'After Lunch', 'End of Night'];
  
  const [schedule, setSchedule] = useState<ScheduleData>(() => {
    try {
      const savedSchedule = window.localStorage.getItem('studySchedule');
      return savedSchedule ? JSON.parse(savedSchedule) : {};
    } catch (error) {
      console.error("Failed to parse schedule from localStorage", error);
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('studySchedule', JSON.stringify(schedule));
    } catch (error) {
      console.error("Failed to save schedule to localStorage", error);
    }
  }, [schedule]);

  const handleScheduleChange = (day: string, slot: string, text: string) => {
    const key = `${day}-${slot}`;
    setSchedule(prev => ({
      ...prev,
      [key]: text
    }));
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-6">Weekly Study Schedule</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {days.map(day => (
          <div key={day} className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-4 flex flex-col">
            <h3 className="text-xl font-semibold text-center text-blue-600 dark:text-blue-500 pb-2 mb-3 border-b border-gray-200 dark:border-gray-700">{day}</h3>
            <div className="space-y-4 flex-grow flex flex-col">
              {timeSlots.map(slot => {
                const key = `${day}-${slot}`;
                const text = schedule[key] || '';
                return (
                  <div key={slot} className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-md flex-grow flex flex-col relative group min-h-[100px]">
                    <h4 className="font-medium text-gray-600 dark:text-gray-400 text-sm mb-1 flex-shrink-0">{slot}</h4>
                    <textarea
                      value={text}
                      onChange={(e) => handleScheduleChange(day, slot, e.target.value)}
                      placeholder="Plan: Subject: Topic..."
                      className="w-full h-full flex-grow bg-transparent text-gray-800 dark:text-gray-200 text-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none resize-none"
                    />
                    {text && (
                      <button
                        onClick={() => onItemClick(text)}
                        className="absolute bottom-2 right-2 p-1.5 bg-blue-600 text-white rounded-full opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-gray-900/50 focus:ring-blue-500"
                        aria-label="Generate study material for this topic"
                        title="Study this topic"
                      >
                        <PlayIcon className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScheduleView;