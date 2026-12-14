import { Link } from "react-router-dom";
import { formatPrice, getStockBadge } from "../utils/formatters";

export default function ProductCard({ product, onEdit, onDelete }) {
  const stockInfo = getStockBadge(product.stock);

  return (
    <article className="product-card">
      <Link to={`/products/${product._id}`} className="product-media-link" aria-label={`View details for ${product.name}`}>
        <img
          src={product.image}
          alt={product.name}
          width="800"
          height="600"
          loading="lazy"
          className="product-card-img"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/images/product-hub.jpg";
          }}
        />
      </Link>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span className="category-pill">{product.category}</span>
          <span className={`stock-pill stock-${stockInfo.tone}`}>{stockInfo.label}</span>
        </div>

        <h3 className="product-card-title">
          <Link to={`/products/${product._id}`}>{product.name}</Link>
        </h3>

        <p className="product-card-desc">
          {product.description.length > 105
            ? `${product.description.slice(0, 102)}...`
            : product.description}
        </p>

        <div className="product-card-footer">
          <strong className="product-price">{formatPrice(product.price)}</strong>

          <div className="product-card-actions">
            <Link to={`/products/${product._id}`} className="btn btn-sm btn-secondary">
              Details
            </Link>
            {onEdit && (
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => onEdit(product)}
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                className="btn btn-sm btn-danger-outline"
                onClick={() => onDelete(product)}
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
