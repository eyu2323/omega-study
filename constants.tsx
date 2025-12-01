import React from 'react';
import { Subject } from './types';
import AtomIcon from './components/icons/AtomIcon';
import BookIcon from './components/icons/BookIcon';
import BrainIcon from './components/icons/BrainIcon';
import CalculatorIcon from './components/icons/CalculatorIcon';
import DnaIcon from './components/icons/DnaIcon';
import GeographyIcon from './components/icons/GeographyIcon';
import HistoryIcon from './components/icons/HistoryIcon';
import EconomicsIcon from './components/icons/EconomicsIcon';

export const SUBJECTS: Subject[] = [
  { 
    name: 'Biology', 
    icon: DnaIcon, 
    topics: ['Cellular Respiration', 'Photosynthesis', 'Genetics', 'Evolution'],
    imageUrl: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  { 
    name: 'Chemistry', 
    icon: AtomIcon,
    topics: ['Atomic Structure', 'Chemical Bonding', 'The Periodic Table', 'Stoichiometry'],
    imageUrl: 'https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  { 
    name: 'Physics', 
    icon: AtomIcon,
    topics: ['Newton\'s Laws of Motion', 'Thermodynamics', 'Electromagnetism', 'Quantum Mechanics'],
    imageUrl: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  { 
    name: 'Math', 
    icon: CalculatorIcon,
    topics: ['Calculus', 'Algebra', 'Trigonometry', 'Statistics'],
    imageUrl: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  { 
    name: 'English', 
    icon: BookIcon,
    topics: ['Shakespeare\'s Romeo and Juliet', 'Literary Devices', 'Grammar and Punctuation', 'Essay Writing'],
    imageUrl: 'https://images.pexels.com/photos/261895/pexels-photo-261895.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  { 
    name: 'Aptitude', 
    icon: BrainIcon,
    topics: ['Logical Reasoning', 'Quantitative Analysis', 'Verbal Ability', 'Data Interpretation'],
    imageUrl: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    name: 'Geography',
    icon: GeographyIcon,
    topics: ['Physical Geography', 'Human Geography', 'Cartography', 'Climate Zones'],
    imageUrl: 'https://images.pexels.com/photos/1618606/pexels-photo-1618606.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    name: 'History',
    icon: HistoryIcon,
    topics: ['The Roman Empire', 'World War I', 'The Renaissance', 'Ancient Egypt'],
    imageUrl: 'https://images.pexels.com/photos/695644/pexels-photo-695644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    name: 'Economics',
    icon: EconomicsIcon,
    topics: ['Supply and Demand', 'Macroeconomics', 'Microeconomics', 'Market Structures'],
    imageUrl: 'https://images.pexels.com/photos/7567560/pexels-photo-7567560.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
];