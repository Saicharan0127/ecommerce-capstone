import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="page-container">
      <div className="empty-panel">
        <h1>404 &mdash; Page Not Found</h1>
        <p>The page you requested does not exist or may have been moved.</p>
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <Link to="/" className="btn btn-primary">
            Go Home
          </Link>
          <Link to="/products" className="btn btn-secondary">
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
