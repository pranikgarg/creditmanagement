import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CounterCard from "../components/CounterCard";
import ImagePlaceholder from "../components/ImagePlaceholder";
import { heroSlides, highlightStats, officeInfo, services } from "../data/siteData";

function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 3500);

    return () => clearInterval(intervalId);
  }, []);

  const currentSlide = heroSlides[slideIndex];

  return (
    <div className="page">
      <section className="section hero-section">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Professional Credit Management</p>
            <h1>Complete Debt Recovery & Credit Risk Solutions</h1>
            <p className="lead">
              We help businesses improve receivables performance, reduce risk,
              and recover outstanding payments through structured global support.
            </p>
            <div className="hero-actions">
              <Link className="btn primary" to="/contact">
                Get Consultation
              </Link>
              <Link className="btn ghost" to="/services">
                Explore Services
              </Link>
            </div>
          </div>
          <div className="carousel-wrap">
            <ImagePlaceholder
              className="carousel-image"
              label={currentSlide.title}
              subtitle={currentSlide.subtitle}
            />
            <div className="carousel-controls">
              <button
                type="button"
                onClick={() =>
                  setSlideIndex(
                    (prev) => (prev - 1 + heroSlides.length) % heroSlides.length,
                  )
                }
              >
                Prev
              </button>
              <div className="carousel-dots">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    className={index === slideIndex ? "dot active" : "dot"}
                    onClick={() => setSlideIndex(index)}
                    aria-label={`Slide ${index + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSlideIndex((prev) => (prev + 1) % heroSlides.length)}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Key Performance Highlights</h2>
          <div className="stats-grid">
            {highlightStats.map((item) => (
              <CounterCard
                key={item.label}
                label={item.label}
                value={item.value}
                suffix={item.suffix}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="title-row">
            <h2>Services Overview</h2>
            <Link to="/services">View All Services</Link>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.slug} className="service-card">
                <ImagePlaceholder label="Service Icon/Image Placeholder" />
                <h3>{service.title}</h3>
                <p>{service.shortDescription}</p>
                <Link to={`/services/${service.slug}`}>Learn More</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Company Associations / Partnerships</h2>
          <div className="logo-grid">
            {Array.from({ length: 8 }).map((_, index) => (
              <ImagePlaceholder
                key={index}
                className="logo-placeholder"
                label={`Partner Logo ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container network-grid">
          <div>
            <h2>Global Network / Footprint</h2>
            <p>
              We operate through a global support network with dedicated
              regional experts and legal partners.
            </p>
            <ul className="check-list">
              <li>Coverage across major trade corridors</li>
              <li>Multi-country partner network support</li>
              <li>Local-language negotiation and escalation</li>
            </ul>
          </div>
          <ImagePlaceholder className="map-placeholder" label="Global Map Placeholder" />
        </div>
      </section>

      <section className="section contact-preview">
        <div className="container preview-grid">
          <div>
            <h2>Connect With Us</h2>
            <p>
              Speak with our team for service consultation and a tailored
              implementation plan.
            </p>
          </div>
          <div>
            <p>
              <strong>Phone:</strong> {officeInfo.phone}
            </p>
            <p>
              <strong>Email:</strong> {officeInfo.email}
            </p>
            <Link className="btn primary" to="/contact">
              Go to Contact Page
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
