import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <strong>NovaMart Product Catalog</strong>
          <p className="footer-sub">
            Full-stack MERN Capstone &mdash; MongoDB Atlas, Express.js, React, and Node.js.
          </p>
        </div>

        <nav aria-label="Footer links">
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        <p className="footer-copy">&copy; 2026 NovaMart. Built by A.V. Sai Charan.</p>
      </div>
    </footer>
  );
}
