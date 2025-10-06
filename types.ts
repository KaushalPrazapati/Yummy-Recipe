
export interface Recipe {
  recipeName: string;
  description: string;
  ingredients: {
    provided: string[];
    missing: string[];
  };
  instructions: string[];
  prepTime: string;
  cookTime: string;
  servings: string;
}
