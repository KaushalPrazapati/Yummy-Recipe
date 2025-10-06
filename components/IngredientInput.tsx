
import React, { useState } from 'react';
import { PlusIcon, XIcon } from './Icon';

interface IngredientInputProps {
  ingredients: string[];
  setIngredients: React.Dispatch<React.SetStateAction<string[]>>;
}

export const IngredientInput: React.FC<IngredientInputProps> = ({ ingredients, setIngredients }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAddIngredient = () => {
    const trimmedInput = inputValue.trim();
    if (trimmedInput && !ingredients.some(ing => ing.toLowerCase() === trimmedInput.toLowerCase())) {
      setIngredients([...ingredients, trimmedInput]);
      setInputValue('');
    }
  };

  const handleRemoveIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter(ingredient => ingredient !== ingredientToRemove));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleAddIngredient();
    }
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g., Chicken breast"
          className="flex-grow p-3 bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-emerald-500 focus:ring-0 rounded-lg transition-colors"
        />
        <button
          onClick={handleAddIngredient}
          className="flex-shrink-0 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-5 rounded-lg transition-transform transform hover:scale-105"
        >
          <PlusIcon className="w-5 h-5"/>
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {ingredients.map((ingredient) => (
          <div
            key={ingredient}
            className="flex items-center bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 text-sm font-medium px-3 py-1 rounded-full animate-fade-in"
          >
            <span>{ingredient}</span>
            <button
              onClick={() => handleRemoveIngredient(ingredient)}
              className="ml-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-200"
            >
              <XIcon className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
