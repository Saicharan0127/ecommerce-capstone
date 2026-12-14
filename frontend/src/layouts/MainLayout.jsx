import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ToastBanner from "../components/ToastBanner";
import { useProducts } from "../context/ProductContext";

export default function MainLayout({ children }) {
  const { toast, clearToast } = useProducts();

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar />
      <ToastBanner toast={toast} onDismiss={clearToast} />
      <main id="main-content" className="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
