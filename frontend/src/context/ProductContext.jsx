import { createContext, useCallback, useContext, useState } from "react";
import {
  fetchProducts,
  fetchCategories,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/api";

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ id: Date.now(), message, type });
  }, []);

  const clearToast = useCallback(() => {
    setToast(null);
  }, []);

  const loadProducts = useCallback(async (filters = {}) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchProducts(filters);
      setProducts(res.data || []);
      return res.data || [];
    } catch (err) {
      setError(err.message || "Failed to fetch products from backend.");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const res = await fetchCategories();
      setCategories(res.data || []);
      return res.data || [];
    } catch (err) {
      setError((prev) => prev || err.message || "Failed to load categories.");
      return [];
    }
  }, []);

  const addProduct = useCallback(
    async (payload) => {
      const res = await createProduct(payload);
      setProducts((prev) => [res.data, ...prev]);
      showToast(`Added "${res.data.name}" to catalog.`, "success");
      loadCategories();
      return res.data;
    },
    [loadCategories, showToast]
  );

  const editProduct = useCallback(
    async (id, payload) => {
      const res = await updateProduct(id, payload);
      setProducts((prev) => prev.map((item) => (item._id === id ? res.data : item)));
      showToast(`Updated "${res.data.name}".`, "success");
      loadCategories();
      return res.data;
    },
    [loadCategories, showToast]
  );

  const removeProduct = useCallback(
    async (id, name) => {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((item) => item._id !== id));
      showToast(`Deleted "${name || "product"}".`, "success");
      loadCategories();
    },
    [loadCategories, showToast]
  );

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        loading,
        error,
        toast,
        showToast,
        clearToast,
        loadProducts,
        loadCategories,
        addProduct,
        editProduct,
        removeProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) {
    throw new Error("useProducts must be used within a ProductProvider.");
  }
  return ctx;
}
