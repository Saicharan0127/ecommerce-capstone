import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { formatPrice } from "../utils/formatters";
import Loader from "../components/Loader";

export default function CategoriesPage() {
  const { categories, loading, error, loadCategories } = useProducts();

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  return (
    <div className="page-container">
      <div className="page-header-bar">
        <div>
          <h1>Product Categories</h1>
          <p>Browse live product categories aggregated from MongoDB.</p>
        </div>
        <Link to="/products" className="btn btn-primary">
          All Products
        </Link>
      </div>

      {loading && categories.length === 0 ? (
        <Loader message="Loading categories..." />
      ) : error && categories.length === 0 ? (
        <div className="error-panel" role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn-secondary" onClick={loadCategories}>
            Retry
          </button>
        </div>
      ) : categories.length === 0 ? (
        <div className="empty-panel">
          <p>No categories found. Add products to generate categories dynamically.</p>
          <Link to="/products" className="btn btn-primary">
            Add Products
          </Link>
        </div>
      ) : (
        <div className="category-grid">
          {categories.map((cat) => (
            <article key={cat.name} className="category-card">
              <img
                src={cat.sampleImage || "/images/product-hub.jpg"}
                alt={cat.name}
                width="800"
                height="600"
                loading="lazy"
                className="category-card-img"
              />
              <div className="category-card-body">
                <h2>{cat.name}</h2>
                <p>
                  {cat.count} {cat.count === 1 ? "item" : "items"} &middot;{" "}
                  {formatPrice(cat.minPrice)} &ndash; {formatPrice(cat.maxPrice)}
                </p>
                <Link
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="btn btn-secondary"
                >
                  Browse {cat.name}
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
