import React from 'react';

export const ZetaIcon: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {/* Package/Payload */}
      <path d="M7 14V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v7" />
      <line x1="7" y1="9" x2="17" y2="9" />
      
      {/* AMR Robot Base */}
      <rect x="3" y="14" width="18" height="6" rx="1.5" />
      
      {/* Base details / sensors */}
      <circle cx="15" cy="17" r="1" fill="currentColor" />
      <line x1="6" y1="17" x2="10" y2="17" />
      
      {/* Wheels */}
      <circle cx="7" cy="20" r="1.5" />
      <circle cx="17" cy="20" r="1.5" />
    </svg>
  );
};
