
import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <div className="w-12 h-12 border-4 border-emerald-200 dark:border-emerald-700 border-t-emerald-500 rounded-full animate-spin"></div>
    </div>
  );
};
