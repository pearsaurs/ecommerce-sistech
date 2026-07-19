

const BASE_URL = "https://sistech-ecommerce-api.leficullen.xyz/api";

async function request(path) {
  const response = await fetch(`${BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Request failed. Status: ${response.status}`);
  }

  const result = await response.json();


  return result.data !== undefined ? result.data : result;
}

// Products
export async function getProducts() {
  return request("/products");
}

export async function getProductById(id) {
  return request(`/products/${id}`);
}

// Stores
export async function getStores() {
  return request("/stores");
}

export async function getStoreById(id) {
  return request(`/stores/${id}`);
}

export async function getStoreProducts(id) {
  return request(`/stores/${id}/products`);
}

// Categories & brands
export async function getCategories() {
  return request("/categories");
}

export async function getBrands() {
  return request("/brands");
}

export async function getStats() {
  return request("/stats");
}


export async function getSlowTest() {
  return request("/testing/slow");
}

export async function getErrorTest() {
  return request("/testing/error");
}

export async function getEmptyTest() {
  return request("/testing/empty");
}
