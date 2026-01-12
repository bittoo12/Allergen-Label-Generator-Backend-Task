module.exports = (ingredient) => {
  return ingredient
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/cheese/g, "")
    .trim();
};
