
import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipeName: { type: Type.STRING, description: "The name of the recipe." },
    description: { type: Type.STRING, description: "A short, enticing description of the dish." },
    ingredients: {
      type: Type.OBJECT,
      properties: {
        provided: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Ingredients from the provided list that are used in this recipe.",
        },
        missing: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "A few common additional ingredients needed for the recipe.",
        },
      },
      required: ["provided", "missing"],
    },
    instructions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Step-by-step instructions to prepare the dish.",
    },
    prepTime: { type: Type.STRING, description: "Estimated preparation time, e.g., '15 minutes'." },
    cookTime: { type: Type.STRING, description: "Estimated cooking time, e.g., '30 minutes'." },
    servings: { type: Type.STRING, description: "Number of servings the recipe makes, e.g., '4 servings'." },
  },
  required: ["recipeName", "description", "ingredients", "instructions", "prepTime", "cookTime", "servings"],
};


export const generateRecipe = async (ingredients: string[]): Promise<Recipe> => {
  const prompt = `
    You are a creative chef. Generate a delicious and practical recipe that primarily uses the following ingredients: ${ingredients.join(', ')}.
    If the ingredients are too sparse, you can suggest a few common pantry staples that might be needed.
    The recipe should be suitable for a home cook.
    Provide a creative name for the dish.
    Make the description sound appetizing.
    The instructions should be clear and easy to follow.
    List which of the provided ingredients are used, and which few additional ones are needed.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
        temperature: 0.8,
        topP: 0.9,
      },
    });

    const jsonText = response.text.trim();
    const recipeData = JSON.parse(jsonText);
    
    // Basic validation to ensure the response shape matches our Recipe type
    if (
      !recipeData.recipeName ||
      !recipeData.instructions ||
      !Array.isArray(recipeData.instructions)
    ) {
      throw new Error("Invalid recipe format received from API.");
    }

    return recipeData as Recipe;

  } catch (error) {
    console.error("Error generating recipe:", error);
    throw new Error("Failed to generate recipe from Gemini API.");
  }
};
