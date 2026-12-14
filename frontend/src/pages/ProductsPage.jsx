import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import ProductFormModal from "../components/ProductFormModal";
import ConfirmDialog from "../components/ConfirmDialog";
import Loader from "../components/Loader";
import { useProducts } from "../context/ProductContext";
import { useDebounce } from "../hooks/useDebounce";

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const {
    products,
    categories,
    loading,
    error,
    loadProducts,
    loadCategories,
    addProduct,
    editProduct,
    removeProduct,
  } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");

  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    loadProducts({
      search: debouncedSearch,
      category,
      minPrice,
      maxPrice,
      sort,
    });
  }, [debouncedSearch, category, minPrice, maxPrice, sort, loadProducts]);

  const handleCategoryChange = (value) => {
    setCategory(value);
    if (value === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", value);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const handleResetFilters = () => {
    setSearch("");
    setCategory("all");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    setSearchParams({}, { replace: true });
  };

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setFormOpen(true);
  };

  const handleSaveProduct = async (payload) => {
    if (editingProduct) {
      await editProduct(editingProduct._id, payload);
    } else {
      await addProduct(payload);
    }
    loadProducts({ search: debouncedSearch, category, minPrice, maxPrice, sort });
  };

  const handleConfirmDelete = async () => {
    if (!deletingProduct) return;
    setDeleteBusy(true);
    try {
      await removeProduct(deletingProduct._id, deletingProduct.name);
      setDeletingProduct(null);
    } finally {
      setDeleteBusy(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header-bar">
        <div>
          <h1>Product Catalog</h1>
          <p>Search, filter, sort, and manage live inventory stored in MongoDB.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleOpenCreate}>
          + Add Product
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <section className="filter-panel" aria-label="Product search and filters">
        <div className="filter-grid">
          <div className="form-field">
            <label htmlFor="filter-search">Search by Name</label>
            <input
              id="filter-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
            />
          </div>

          <div className="form-field">
            <label htmlFor="filter-category">Category</label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.name} value={cat.name}>
                  {cat.name} ({cat.count})
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="filter-min-price">Min Price ($)</label>
            <input
              id="filter-min-price"
              type="number"
              min="0"
              step="1"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="0"
            />
          </div>

          <div className="form-field">
            <label htmlFor="filter-max-price">Max Price ($)</label>
            <input
              id="filter-max-price"
              type="number"
              min="0"
              step="1"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="500"
            />
          </div>

          <div className="form-field">
            <label htmlFor="filter-sort">Sort By</label>
            <select id="filter-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name_asc">Name: A to Z</option>
              <option value="name_desc">Name: Z to A</option>
            </select>
          </div>
        </div>

        <div className="filter-summary">
          <span>
            Showing <strong>{products.length}</strong>{" "}
            {products.length === 1 ? "product" : "products"}
          </span>
          <button type="button" className="btn btn-sm btn-secondary" onClick={handleResetFilters}>
            Reset Filters
          </button>
        </div>
      </section>

      {/* Catalog Grid */}
      {loading ? (
        <Loader message="Loading products from MongoDB..." />
      ) : error ? (
        <div className="error-panel" role="alert">
          <p>{error}</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              loadProducts({ search: debouncedSearch, category, minPrice, maxPrice, sort })
            }
          >
            Retry
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="empty-panel">
          <h2>No Matching Products</h2>
          <p>Try adjusting your search keywords, category, or price range filters.</p>
          <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onEdit={handleOpenEdit}
              onDelete={setDeletingProduct}
            />
          ))}
        </div>
      )}

      <ProductFormModal
        open={formOpen}
        initialProduct={editingProduct}
        onSave={handleSaveProduct}
        onClose={() => setFormOpen(false)}
      />

      <ConfirmDialog
        open={Boolean(deletingProduct)}
        title="Delete Product"
        message={
          deletingProduct
            ? `Are you sure you want to permanently delete "${deletingProduct.name}" from the database?`
            : ""
        }
        busy={deleteBusy}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingProduct(null)}
      />
    </div>
  );
}
