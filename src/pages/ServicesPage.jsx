import { Link } from "react-router-dom";
import ImagePlaceholder from "../components/ImagePlaceholder";
import { services } from "../data/siteData";

function ServicesPage() {
  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <p className="eyebrow">Our Services</p>
          <h1>Complete Service Portfolio</h1>
          <p className="lead">
            Explore our service capabilities in collection, credit assessment,
            due diligence, and legal support.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container services-grid">
          {services.map((service) => (
            <article key={service.slug} className="service-card">
              <ImagePlaceholder label="Service Icon/Image Placeholder" />
              <h2>{service.title}</h2>
              <p>{service.shortDescription}</p>
              <Link className="learn-link" to={`/services/${service.slug}`}>
                Learn More
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;
