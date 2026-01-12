const xlsx = require("xlsx");

exports.readRecipesFromExcel = (filePath) => {
  try {
    const workbook = xlsx.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = xlsx.utils.sheet_to_json(sheet);

    const recipes = {};

    rows.forEach(row => {
      const recipe = row.Product?.trim();
      const ingredient = row.Ingredients?.trim();

      if (!recipe || !ingredient) return;

      if (!recipes[recipe]) recipes[recipe] = [];
      recipes[recipe].push(ingredient);
    });

    return recipes;
  } catch {
    throw new Error("Malformed or unreadable Excel file");
  }
};
