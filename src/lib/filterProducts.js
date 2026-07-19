
export function filterProducts(products, { searchTerm, category, sortBy }) {
  let result = [...products];

  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    result = result.filter((p) => (p.name || p.title || "").toLowerCase().includes(term));
  }

  if (category) {
    result = result.filter((p) => {
      const productCategory = typeof p.category === "string" ? p.category : p.category?.name;
      return productCategory === category;
    });
  }

  switch (sortBy) {
    case "price-asc":
      result.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
      break;
    case "price-desc":
      result.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
      break;
    case "name-asc":
      result.sort((a, b) => (a.name || a.title || "").localeCompare(b.name || b.title || ""));
      break;
    default:
      break;
  }

  return result;
}
