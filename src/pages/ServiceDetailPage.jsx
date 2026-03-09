import { Link, useParams } from "react-router-dom";
import ImagePlaceholder from "../components/ImagePlaceholder";
import { services } from "../data/siteData";

function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return (
      <div className="page">
        <section className="section">
          <div className="container">
            <h1>Service Not Found</h1>
            <p>The requested service page is not available.</p>
            <Link className="btn primary" to="/services">
              Back to Services
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <p className="eyebrow">Service Details</p>
          <h1>{service.title}</h1>
          <p className="lead">{service.details}</p>
        </div>
      </section>

      <section className="section">
        <div className="container detail-grid">
          <ImagePlaceholder
            className="detail-image"
            label="Service Supporting Image Placeholder"
          />
          <article className="content-card">
            <h2>Key Benefits</h2>
            <ul className="check-list">
              {service.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container content-card">
          <h2>Process / Workflow</h2>
          <ol className="workflow-list">
            {service.process.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <Link className="btn primary" to="/contact">
            Request Service Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}

export default ServiceDetailPage;
