import React from 'react';

interface RecommendedScheduleViewProps {
  onItemClick: (text: string) => void;
}

const recommendedData: { [key: string]: string } = {
  'Monday-Morning': 'Math: Review Calculus concepts (Limits & Derivatives).',
  'Monday-After Lunch': 'Biology: Study Cellular Respiration pathways.',
  'Monday-End of Night': 'English: Read Chapters 1-3 of "Romeo and Juliet".',
  'Tuesday-Morning': 'Chemistry: Focus on Atomic Structure and electron configurations.',
  'Tuesday-After Lunch': 'Physics: Newton\'s First and Second Laws of Motion.',
  'Tuesday-End of Night': 'Aptitude: Practice Logical Reasoning puzzles.',
  'Wednesday-Morning': 'Math: Practice integration techniques.',
  'Wednesday-After Lunch': 'Biology: Deep dive into Photosynthesis light-dependent reactions.',
  'Wednesday-End of Night': 'English: Analyze literary devices in the assigned reading.',
  'Thursday-Morning': 'Chemistry: Understand Chemical Bonding (Ionic vs. Covalent).',
  'Thursday-After Lunch': 'Physics: Newton\'s Third Law and applications.',
  'Thursday-End of Night': 'Aptitude: Work on Quantitative Analysis problems.',
  'Friday-Morning': 'Review subjects from the week you found most challenging.',
  'Friday-After Lunch': 'Take a practice test on a chosen topic from the week.',
  'Friday-End of Night': 'Relax or review notes lightly.',
  'Saturday-Morning': 'Physics: Study Thermodynamics concepts.',
  'Saturday-After Lunch': 'Chemistry: The Periodic Table trends.',
  'Saturday-End of Night': 'Review all subjects from the week.',
  'Sunday-Morning': 'Rest and recreation.',
  'Sunday-After Lunch': 'Plan your personal schedule for the upcoming week.',
  'Sunday-End of Night': 'Light reading or preparing materials for Monday.',
};

const RecommendedScheduleView: React.FC<RecommendedScheduleViewProps> = ({ onItemClick }) => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const timeSlots = ['Morning', 'After Lunch', 'End of Night'];

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-2">Recommended Schedule</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">A balanced study plan to guide your week. Click any item to start studying.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {days.map(day => (
          <div key={day} className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-4 flex flex-col">
            <h3 className="text-xl font-semibold text-center text-blue-600 dark:text-blue-500 pb-2 mb-3 border-b border-gray-200 dark:border-gray-700">{day}</h3>
            <div className="space-y-4 flex-grow flex flex-col">
              {timeSlots.map(slot => {
                 const text = recommendedData[`${day}-${slot}`] || 'Free Slot';
                 const isActionable = !!recommendedData[`${day}-${slot}`];
                 return (
                  <button 
                    key={slot} 
                    onClick={() => onItemClick(text)}
                    disabled={!isActionable}
                    className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-md flex-grow flex flex-col min-h-[100px] text-left transition-colors disabled:cursor-default enabled:hover:bg-blue-50 enabled:dark:hover:bg-blue-900/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <h4 className="font-medium text-gray-600 dark:text-gray-400 text-sm mb-1 flex-shrink-0">{slot}</h4>
                    <p className="text-gray-800 dark:text-gray-200 text-sm flex-grow">
                      {text}
                    </p>
                  </button>
                 );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedScheduleView;