import { useEffect } from "react";
import { Link } from "react-router-dom";
import heroBanner from "../assets/hero-banner.svg";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import { useProducts } from "../context/ProductContext";

export default function HomePage() {
  const { products, categories, loading, error, loadProducts, loadCategories } = useProducts();

  useEffect(() => {
    loadProducts({ sort: "newest" });
    loadCategories();
  }, [loadProducts, loadCategories]);

  const featuredProducts = products.slice(0, 3);

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Full-Stack MERN Catalog</span>
          <h1>Discover Curated Tech &amp; Everyday Essentials</h1>
          <p className="hero-lead">
            Browse real-time inventory backed by MongoDB Atlas, search and filter dynamically by
            category or price range, and manage products seamlessly through a RESTful Express API.
          </p>
          <div className="btn-row">
            <Link to="/products" className="btn btn-primary">
              Browse All Products
            </Link>
            <Link to="/categories" className="btn btn-secondary">
              Explore Categories
            </Link>
          </div>
        </div>

        <figure className="hero-media">
          <img
            src={heroBanner}
            width="560"
            height="400"
            alt="NovaMart MERN Product Catalog architecture visual"
          />
        </figure>
      </section>

      {/* Categories Preview */}
      {categories.length > 0 && (
        <section className="page-section">
          <div className="section-head">
            <div>
              <h2>Shop by Category</h2>
              <p>Live category aggregations directly from MongoDB.</p>
            </div>
            <Link to="/categories" className="section-link">
              View all categories &rarr;
            </Link>
          </div>

          <div className="category-strip">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="category-tile"
              >
                <strong>{cat.name}</strong>
                <span>
                  {cat.count} {cat.count === 1 ? "product" : "products"}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="page-section">
        <div className="section-head">
          <div>
            <h2>Featured Catalog Items</h2>
            <p>Latest additions synced from our Express &amp; MongoDB backend.</p>
          </div>
          <Link to="/products" className="section-link">
            Manage full catalog &rarr;
          </Link>
        </div>

        {loading && products.length === 0 ? (
          <Loader message="Loading featured products from backend..." />
        ) : error && products.length === 0 ? (
          <div className="error-panel" role="alert">
            <p>{error}</p>
            <button type="button" className="btn btn-secondary" onClick={() => loadProducts()}>
              Retry
            </button>
          </div>
        ) : featuredProducts.length === 0 ? (
          <div className="empty-panel">
            <p>No products in the database yet. Head to Products to add your first item.</p>
            <Link to="/products" className="btn btn-primary">
              Go to Products
            </Link>
          </div>
        ) : (
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
