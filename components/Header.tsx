
import React from 'react';
import { ChefHatIcon } from './Icon';

export const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 py-4 md:px-8 flex items-center justify-center">
        <ChefHatIcon className="w-8 h-8 md:w-10 md:h-10 text-emerald-500 mr-3" />
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
            Gemini Recipe Generator
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 hidden sm:block">
            Turn your ingredients into inspiration.
          </p>
        </div>
      </div>
    </header>
  );
};
