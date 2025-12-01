import React from 'react';

export interface Subject {
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  topics: string[];
  imageUrl: string;
}

export interface ExamQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}