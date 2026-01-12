const axios = require("axios");
const normalize = require("../utils/ingredient.normalizer.js");
const fallbackAllergens = require("../utils/ingredient.normalizer.js");

const OFF_API = "https://world.openfoodfacts.org/cgi/search.pl";

exports.analyzeRecipe = async (recipeName, ingredients) => {
        console.log("recipe name is ->>",recipeName);
        console.log("ingredients name is ->>",ingredients);
  const allergensSet = new Set();
  const flaggedIngredients = {};
  const unrecognizedIngredients = [];

  for (const raw of ingredients) {
    const normalized = normalize(raw);
    let allergens = [];

    //  Open Food Facts API
    try {
      const response = await axios.get(OFF_API, {
        params: {
          search_terms: normalized,
          search_simple: 1,
          json: 1,
          page_size: 1
        }
      });

      const product = response.data.products?.[0];
      if (product?.allergens_tags?.length) {
        allergens = product.allergens_tags.map(a => a.replace("en:", ""));
      }
    } catch {
//         console.log("from catch block");
//      console.log("Error during api calls->>>>")
    }


    if (!allergens.length && fallbackAllergens[normalized]) {
      allergens = fallbackAllergens[normalized];
    }


    if (!allergens.length) {
      unrecognizedIngredients.push(raw);
      continue;
    }

    flaggedIngredients[raw] = allergens;
    allergens.forEach(a => allergensSet.add(a));
  }

  return {
    recipe_name: recipeName,
    allergens: [...allergensSet],
    flagged_ingredients: flaggedIngredients,
    unrecognized_ingredients: unrecognizedIngredients,
    message:
      unrecognizedIngredients.length > 0
        ? "Some ingredients were not recognized."
        : "Processed successfully."
  };
};
