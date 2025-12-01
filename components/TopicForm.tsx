import React, { useState, useEffect } from 'react';
import { Subject } from '../types';

interface TopicFormProps {
  subject: Subject;
  onGenerate: (subject: string, topic: string) => void;
  isLoading: boolean;
  onAddTopic: (subjectName: string, newTopic: string) => void;
}

const TopicForm: React.FC<TopicFormProps> = ({ subject, onGenerate, isLoading, onAddTopic }) => {
  const [topic, setTopic] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [isAddingTopic, setIsAddingTopic] = useState(false);
  const Icon = subject.icon;

  useEffect(() => {
    setTopic('');
    setNewTopic('');
    setIsAddingTopic(false);
  }, [subject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim() && !isLoading) {
      onGenerate(subject.name, topic.trim());
    }
  };

  const handleTopicClick = (selectedTopic: string) => {
    setTopic(selectedTopic);
  };
  
  const handleAddTopicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTopic.trim()) {
      onAddTopic(subject.name, newTopic.trim());
      setNewTopic('');
      setIsAddingTopic(false);
    }
  };

  const handleCancelAddTopic = () => {
    setNewTopic('');
    setIsAddingTopic(false);
  };


  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 sm:p-8 max-w-2xl mx-auto sm:mt-12 animate-fade-in">
      <div className="flex items-center mb-6">
        <Icon className="h-10 w-10 sm:h-12 sm:w-12 text-blue-600 dark:text-blue-500" />
        <h3 className="text-2xl sm:text-3xl font-bold ml-4 text-gray-900 dark:text-gray-50">{subject.name}</h3>
      </div>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Enter a topic related to {subject.name} to generate an AI-powered exam and study notes.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., Cellular Respiration"
          className="flex-grow bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-md px-4 py-3 text-gray-900 dark:text-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base sm:text-lg"
          disabled={isLoading}
          autoFocus
        />
        <button
          type="submit"
          disabled={isLoading || !topic.trim()}
          className="bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition-colors hover:bg-blue-600 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed text-base sm:text-lg"
        >
          {isLoading ? 'Generating...' : 'Generate'}
        </button>
      </form>

      {subject.topics && subject.topics.length > 0 && (
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h4 className="text-md font-semibold text-gray-500 dark:text-gray-400 mb-4">Or select a topic:</h4>
          <div className="flex flex-wrap gap-3 items-center">
            {subject.topics.map((suggestedTopic) => (
              <button
                key={suggestedTopic}
                onClick={() => handleTopicClick(suggestedTopic)}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-full text-sm transition-colors hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-800 focus:ring-blue-500 disabled:opacity-50"
                disabled={isLoading}
              >
                {suggestedTopic}
              </button>
            ))}

            {!isAddingTopic ? (
               <button
                onClick={() => setIsAddingTopic(true)}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-600 border border-transparent text-gray-600 dark:text-gray-200 rounded-full text-sm font-semibold transition-colors hover:bg-blue-200 dark:hover:bg-blue-800 disabled:opacity-50"
                disabled={isLoading}
              >
                + Add Topic
              </button>
            ) : (
              <form onSubmit={handleAddTopicSubmit} className="flex gap-2 items-center animate-fade-in w-full sm:w-auto">
                <input
                  type="text"
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  placeholder="New topic name"
                  className="flex-grow bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm text-gray-900 dark:text-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={isLoading}
                  autoFocus
                  onKeyDown={(e) => e.key === 'Escape' && handleCancelAddTopic()}
                />
                <button
                  type="submit"
                  disabled={isLoading || !newTopic.trim()}
                  className="bg-blue-600 text-white font-bold p-2 rounded-md transition-colors hover:bg-blue-500 disabled:bg-gray-400 dark:disabled:bg-gray-600"
                  aria-label="Add topic"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
                </button>
                 <button
                  type="button"
                  onClick={handleCancelAddTopic}
                  className="bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 p-2 rounded-md transition-colors hover:bg-gray-400 dark:hover:bg-gray-500"
                  aria-label="Cancel adding topic"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TopicForm;