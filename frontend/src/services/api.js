const rawEnvUrl = import.meta.env.VITE_API_BASE_URL?.trim();

// Production builds must supply VITE_API_BASE_URL; localhost is only used during Vite local dev.
const API_BASE_URL = rawEnvUrl
  ? rawEnvUrl.replace(/\/+$/, "")
  : import.meta.env.DEV
    ? "http://localhost:5000/api"
    : "";

async function request(endpoint, options = {}) {
  if (!API_BASE_URL) {
    throw new Error(
      "VITE_API_BASE_URL is not configured for production. Set it to your deployed Render backend URL."
    );
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`Unexpected server response (HTTP ${response.status}).`);
  }

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || `Request failed with HTTP ${response.status}.`);
  }

  return payload;
}

export async function fetchProducts(filters = {}) {
  const params = new URLSearchParams();
  if (filters.search?.trim()) params.set("search", filters.search.trim());
  if (filters.category && filters.category !== "all") params.set("category", filters.category);
  if (filters.minPrice !== "" && filters.minPrice !== undefined) params.set("minPrice", filters.minPrice);
  if (filters.maxPrice !== "" && filters.maxPrice !== undefined) params.set("maxPrice", filters.maxPrice);
  if (filters.sort) params.set("sort", filters.sort);

  const query = params.toString();
  return request(`/products${query ? `?${query}` : ""}`);
}

export async function fetchProductById(id) {
  return request(`/products/${encodeURIComponent(id)}`);
}

export async function createProduct(productData) {
  return request("/products", {
    method: "POST",
    body: JSON.stringify(productData),
  });
}

export async function updateProduct(id, productData) {
  return request(`/products/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(productData),
  });
}

export async function deleteProduct(id) {
  return request(`/products/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function fetchCategories() {
  return request("/categories");
}
