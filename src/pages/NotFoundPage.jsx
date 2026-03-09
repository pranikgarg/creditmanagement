import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <h1>Page Not Found</h1>
          <p>The page you are looking for does not exist.</p>
          <Link className="btn primary" to="/">
            Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}

export default NotFoundPage;
