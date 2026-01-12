const express = require("express");
const { generateAllergenLabels } = require("./controllers/recipe.controller");

const app = express();

app.get("/allergen-labels", generateAllergenLabels);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
