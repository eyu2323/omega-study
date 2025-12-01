import React from 'react';

const DnaIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14.5 12.5c-1.5-1-1.5-3-1-4.5" />
    <path d="M9.5 10.5c1.5 1 1.5 3 1 4.5" />
    <path d="M17 6.5c-1.5 1.5-1.5 3.5-1 5.5" />
    <path d="M7 17.5c1.5-1.5 1.5-3.5 1-5.5" />
    <path d="M19 9.5c-1.5 1.5-1.5 3.5-1 5.5" />
    <path d="M5 14.5c1.5-1.5 1.5-3.5 1-5.5" />
    <path d="M12 2v20" />
  </svg>
);

export default DnaIcon;
