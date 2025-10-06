
import React from 'react';
import type { Recipe } from '../types';
import { ClockIcon, UsersIcon, CheckCircleIcon, XCircleIcon } from './Icon';

interface RecipeDisplayProps {
  recipe: Recipe;
}

const InfoPill: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
    <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-full px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300">
        {icon}
        <span className="ml-2">{text}</span>
    </div>
);

export const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe }) => {
  return (
    <div className="mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg animate-fade-in-up">
      <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">{recipe.recipeName}</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6 italic">{recipe.description}</p>
      
      <div className="flex flex-wrap gap-4 mb-8">
        <InfoPill icon={<ClockIcon className="w-4 h-4 text-emerald-500" />} text={`Prep: ${recipe.prepTime}`} />
        <InfoPill icon={<ClockIcon className="w-4 h-4 text-orange-500" />} text={`Cook: ${recipe.cookTime}`} />
        <InfoPill icon={<UsersIcon className="w-4 h-4 text-blue-500" />} text={`${recipe.servings}`} />
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
            <h3 className="text-xl font-bold mb-4 border-b-2 border-emerald-500 pb-2">Ingredients</h3>
            <div className="space-y-4">
                <div>
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">You Have:</h4>
                    <ul className="space-y-2">
                        {recipe.ingredients.provided.map((ing) => (
                            <li key={ing} className="flex items-center text-gray-800 dark:text-gray-200">
                                <CheckCircleIcon className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0" />
                                <span>{ing}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                {recipe.ingredients.missing.length > 0 && (
                    <div>
                        <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">You'll Need:</h4>
                        <ul className="space-y-2">
                            {recipe.ingredients.missing.map((ing) => (
                                <li key={ing} className="flex items-center text-gray-800 dark:text-gray-200">
                                    <XCircleIcon className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" />
                                    <span>{ing}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
        
        <div>
            <h3 className="text-xl font-bold mb-4 border-b-2 border-emerald-500 pb-2">Instructions</h3>
            <ol className="list-decimal list-inside space-y-4 text-gray-700 dark:text-gray-300">
            {recipe.instructions.map((step, index) => (
                <li key={index} className="pl-2 leading-relaxed">
                    <span className="font-semibold text-gray-800 dark:text-gray-200">Step {index + 1}:</span> {step}
                </li>
            ))}
            </ol>
        </div>
      </div>
    </div>
  );
};
