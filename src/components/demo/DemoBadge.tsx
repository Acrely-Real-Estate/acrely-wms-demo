import React from 'react';

interface DemoBadgeProps {
  label?: string;
}

export const DemoBadge: React.FC<DemoBadgeProps> = ({ label = "DEMO" }) => {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 ml-2 uppercase tracking-wide border border-blue-200 dark:border-blue-800/50 align-middle shrink-0">
      {label}
    </span>
  );
};
