import { useEffect, useState } from "react";

const SAMPLE_IMAGE_OPTIONS = [
  "/images/product-headphones.jpg",
  "/images/product-smartwatch.jpg",
  "/images/product-keyboard.jpg",
  "/images/product-lamp.jpg",
  "/images/product-backpack.jpg",
  "/images/product-speaker.jpg",
  "/images/product-mouse.jpg",
  "/images/product-kettle.jpg",
  "/images/product-hub.jpg",
  "/images/product-webcam.jpg",
];

const INITIAL_FORM = {
  name: "",
  description: "",
  price: "",
  category: "Electronics",
  image: "/images/product-headphones.jpg",
  stock: "",
};

export default function ProductFormModal({ open, initialProduct, onSave, onClose }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isEditMode = Boolean(initialProduct);

  useEffect(() => {
    if (!open) return;
    if (initialProduct) {
      setForm({
        name: initialProduct.name || "",
        description: initialProduct.description || "",
        price: String(initialProduct.price ?? ""),
        category: initialProduct.category || "Electronics",
        image: initialProduct.image || "/images/product-headphones.jpg",
        stock: String(initialProduct.stock ?? ""),
      });
    } else {
      setForm(INITIAL_FORM);
    }
    setError("");
  }, [open, initialProduct]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category.trim(),
      image: form.image.trim(),
      stock: Number(form.stock),
    };

    if (payload.name.length < 2) {
      setError("Product name must be at least 2 characters.");
      return;
    }
    if (payload.description.length < 10) {
      setError("Description must be at least 10 characters.");
      return;
    }
    if (Number.isNaN(payload.price) || payload.price < 0) {
      setError("Price must be a valid non-negative number.");
      return;
    }
    if (!Number.isInteger(payload.stock) || payload.stock < 0) {
      setError("Stock must be a non-negative whole integer.");
      return;
    }
    if (!payload.image) {
      setError("Product image URL or path is required.");
      return;
    }

    setSubmitting(true);
    try {
      await onSave(payload);
      onClose();
    } catch (err) {
      setError(err.message || "Failed to save product.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" role="presentation">
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <div className="modal-header">
          <h2 id="product-modal-title">{isEditMode ? "Edit Product" : "Add New Product"}</h2>
          <button type="button" className="toast-close" onClick={onClose} aria-label="Close modal">
            &times;
          </button>
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <form className="product-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="prod-name">Product Name</label>
            <input
              id="prod-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g., Wireless Studio Headphones"
              required
            />
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="prod-price">Price (USD)</label>
              <input
                id="prod-price"
                name="price"
                type="number"
                step="0.01"
                min="0"
                value={form.price}
                onChange={handleChange}
                placeholder="99.99"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="prod-stock">Stock Quantity</label>
              <input
                id="prod-stock"
                name="stock"
                type="number"
                step="1"
                min="0"
                value={form.stock}
                onChange={handleChange}
                placeholder="25"
                required
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="prod-category">Category</label>
              <input
                id="prod-category"
                name="category"
                type="text"
                list="category-suggestions"
                value={form.category}
                onChange={handleChange}
                required
              />
              <datalist id="category-suggestions">
                <option value="Electronics" />
                <option value="Audio" />
                <option value="Wearables" />
                <option value="Home & Living" />
                <option value="Accessories" />
              </datalist>
            </div>

            <div className="form-field">
              <label htmlFor="prod-image">Image URL or Local Path</label>
              <input
                id="prod-image"
                name="image"
                type="text"
                list="image-suggestions"
                value={form.image}
                onChange={handleChange}
                placeholder="/images/product-headphones.jpg"
                required
              />
              <datalist id="image-suggestions">
                {SAMPLE_IMAGE_OPTIONS.map((img) => (
                  <option key={img} value={img} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="prod-desc">Description</label>
            <textarea
              id="prod-desc"
              name="description"
              rows="4"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe features, specifications, and materials..."
              required
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Saving..." : isEditMode ? "Update Product" : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
