export default function AboutPage() {
  return (
    <div className="page-container narrow-page">
      <h1>About NovaMart Catalog</h1>
      <p className="lead-text">
        NovaMart is a modular full-stack MERN (MongoDB, Express.js, React.js, Node.js) E-Commerce
        Product Catalog engineered for clean architecture, cloud persistence, and responsive UX.
      </p>

      <div className="info-grid">
        <article className="info-card">
          <h2>Backend Architecture</h2>
          <p>
            Built on Node.js and Express with separate config, models, controllers, routes, and
            validation/error-handling middleware connected to MongoDB Atlas via Mongoose.
          </p>
        </article>

        <article className="info-card">
          <h2>Frontend Engineering</h2>
          <p>
            Powered by React, React Router DOM with route-level lazy loading, Context API state
            management, debounced search filtering, and mobile-first responsive CSS3.
          </p>
        </article>

        <article className="info-card">
          <h2>Security &amp; Deployment</h2>
          <p>
            Uses Helmet security headers, environment-driven CORS allowlists, strict schema and
            payload validation, and clean separation between Vercel frontend and Render API hosting.
          </p>
        </article>
      </div>
    </div>
  );
}
