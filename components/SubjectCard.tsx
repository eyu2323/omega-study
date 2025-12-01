import React, { useState } from 'react';
import { Subject } from '../types';

interface SubjectCardProps {
  subject: Subject;
  onGenerate: (subject: string, topic: string) => void;
  isLoading: boolean;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ subject, onGenerate, isLoading }) => {
  const [topic, setTopic] = useState('');
  const Icon = subject.icon;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim() && !isLoading) {
      onGenerate(subject.name, topic.trim());
    }
  };

  return (
    <div className="bg-card rounded-xl shadow-lg border border-border p-6 transition-transform hover:scale-105 hover:border-accent flex flex-col">
      <div className="flex items-center mb-4">
        <Icon className="h-10 w-10 text-accent" />
        <h3 className="text-2xl font-bold ml-4 text-text-primary">{subject.name}</h3>
      </div>
      <p className="text-text-secondary mb-4 flex-grow">Enter a topic to generate AI-powered questions and notes.</p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., Photosynthesis"
          className="flex-grow bg-background border border-border rounded-md px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !topic.trim()}
          className="bg-primary text-white font-bold py-2 px-4 rounded-md transition-colors hover:bg-secondary disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Generating...' : 'Generate'}
        </button>
      </form>
    </div>
  );
};

export default SubjectCard;
