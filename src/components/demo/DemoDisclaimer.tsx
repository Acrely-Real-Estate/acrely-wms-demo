import React from 'react';

export const DemoDisclaimer: React.FC = () => {
  return (
    <div className="mt-8 mb-4 mx-4 sm:mx-8 p-4 bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-center">
      <p className="text-xs text-slate-500 dark:text-slate-400">
        This is an interactive Acrely WMS demonstration using sample data. Features, workflows and availability may differ from a production deployment.
      </p>
    </div>
  );
};
