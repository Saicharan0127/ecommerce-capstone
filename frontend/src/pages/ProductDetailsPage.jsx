import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchProductById } from "../services/api";
import { useProducts } from "../context/ProductContext";
import { formatDate, formatPrice, getStockBadge } from "../utils/formatters";
import Loader from "../components/Loader";
import ProductFormModal from "../components/ProductFormModal";
import ConfirmDialog from "../components/ConfirmDialog";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { editProduct, removeProduct } = useProducts();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteBusy, setDeleteBusy] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetchProductById(id);
        if (active) setProduct(res.data);
      } catch (err) {
        if (active) setError(err.message || "Unable to load product details.");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id]);

  const handleSave = async (payload) => {
    const updated = await editProduct(product._id, payload);
    setProduct(updated);
  };

  const handleDelete = async () => {
    if (!product) return;
    setDeleteBusy(true);
    try {
      await removeProduct(product._id, product.name);
      navigate("/products");
    } finally {
      setDeleteBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <Loader message="Loading product details..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="page-container">
        <div className="error-panel" role="alert">
          <h1>Product Unavailable</h1>
          <p>{error || "The requested product could not be found."}</p>
          <Link to="/products" className="btn btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const stockInfo = getStockBadge(product.stock);

  return (
    <div className="page-container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/products">&larr; Back to Catalog</Link>
      </nav>

      <article className="details-layout">
        <figure className="details-media">
          <img
            src={product.image}
            alt={product.name}
            width="800"
            height="600"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/images/product-hub.jpg";
            }}
          />
        </figure>

        <div className="details-info">
          <div className="product-card-meta">
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="category-pill"
            >
              {product.category}
            </Link>
            <span className={`stock-pill stock-${stockInfo.tone}`}>{stockInfo.label}</span>
          </div>

          <h1>{product.name}</h1>
          <p className="details-price">{formatPrice(product.price)}</p>
          <p className="details-desc">{product.description}</p>

          <dl className="details-specs">
            <div>
              <dt>Stock Available</dt>
              <dd>{product.stock} units</dd>
            </div>
            <div>
              <dt>Added On</dt>
              <dd>{formatDate(product.createdAt)}</dd>
            </div>
            <div>
              <dt>Last Updated</dt>
              <dd>{formatDate(product.updatedAt)}</dd>
            </div>
          </dl>

          <div className="btn-row">
            <button type="button" className="btn btn-primary" onClick={() => setEditOpen(true)}>
              Edit Product
            </button>
            <button
              type="button"
              className="btn btn-danger-outline"
              onClick={() => setDeleteOpen(true)}
            >
              Delete Product
            </button>
          </div>
        </div>
      </article>

      <ProductFormModal
        open={editOpen}
        initialProduct={product}
        onSave={handleSave}
        onClose={() => setEditOpen(false)}
      />

      <ConfirmDialog
        open={deleteOpen}
        title="Delete Product"
        message={`Are you sure you want to delete "${product.name}"?`}
        busy={deleteBusy}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </div>
  );
}
