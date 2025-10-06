
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { IngredientInput } from './components/IngredientInput';
import { RecipeDisplay } from './components/RecipeDisplay';
import { Loader } from './components/Loader';
import { Button } from './components/Button';
import { generateRecipe } from './services/geminiService';
import type { Recipe } from './types';
import { ChefHatIcon } from './components/Icon';

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>(['Tomatoes', 'Onion', 'Garlic']);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateRecipe = useCallback(async () => {
    if (ingredients.length === 0) {
      setError('Please add at least one ingredient.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setRecipe(null);

    try {
      const generatedRecipe = await generateRecipe(ingredients);
      setRecipe(generatedRecipe);
    } catch (err) {
      setError('Sorry, I couldn\'t come up with a recipe. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [ingredients]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-200 font-sans transition-colors duration-300">
      <Header />
      <main className="container mx-auto p-4 md:p-8 max-w-4xl">
        <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-6 md:p-8 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-200 mb-2">Your Ingredients</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-4">Add the ingredients you have, and we'll whip up a recipe for you.</p>
            <IngredientInput ingredients={ingredients} setIngredients={setIngredients} />
          </div>

          <div className="text-center">
            <Button
              onClick={handleGenerateRecipe}
              disabled={isLoading || ingredients.length === 0}
              isLoading={isLoading}
            >
               <ChefHatIcon className="w-5 h-5 mr-2" />
              {isLoading ? 'Crafting your recipe...' : 'Generate Recipe'}
            </Button>
          </div>

          {error && <div className="text-center text-red-500 dark:text-red-400 bg-red-100 dark:bg-red-900/20 p-4 rounded-lg">{error}</div>}
          
          {isLoading && <Loader />}
          
          {recipe && !isLoading && <RecipeDisplay recipe={recipe} />}

          {!recipe && !isLoading && !error && (
            <div className="text-center py-10 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl mt-8">
              <ChefHatIcon className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-500" />
              <p className="mt-4 text-lg font-medium text-gray-500 dark:text-gray-400">Your recipe will appear here!</p>
              <p className="text-sm text-gray-400 dark:text-gray-500">Let's get cooking.</p>
            </div>
          )}
        </div>
      </main>
       <footer className="text-center p-4 text-xs text-gray-400 dark:text-gray-600">
        <p>Powered by Google Gemini. Recipes are AI-generated and should be prepared with care.</p>
      </footer>
    </div>
  );
};

export default App;
