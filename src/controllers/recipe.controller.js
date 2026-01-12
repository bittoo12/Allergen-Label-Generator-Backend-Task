const path = require("path");
const { readRecipesFromExcel } = require("../services/excel.service");
const { analyzeRecipe } = require("../services/allergen.service");

exports.generateAllergenLabels = async (req, res) => {
  try {
    const filePath = path.join(__dirname, "../../data/recipes.xlsx");
    const recipes = readRecipesFromExcel(filePath);

    const results = [];
    for (const [recipeName, ingredients] of Object.entries(recipes)) {
      results.push(await analyzeRecipe(recipeName, ingredients));
    }

    res.json({ recipes: results });
  } catch (error) {
    res.status(500).json({
      error: "Failed to generate allergen labels",
      details: error.message
    });
  }
};
