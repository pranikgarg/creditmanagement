import ImagePlaceholder from "../components/ImagePlaceholder";

function AboutPage() {
  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <p className="eyebrow">About Us</p>
          <h1>Trusted Partner for Debt Recovery & Credit Intelligence</h1>
          <p className="lead">
            We support organizations with structured credit risk management,
            professional collections, and practical recovery workflows.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container two-column">
          <article className="content-card">
            <h2>Company Introduction</h2>
            <p>
              Our company delivers credit and debt-management services designed
              to improve cash flow predictability and reduce receivables risk
              for growing businesses.
            </p>
          </article>
          <ImagePlaceholder
            className="about-image"
            label="Company Office / Team Image Placeholder"
          />
        </div>
      </section>

      <section className="section">
        <div className="container two-column">
          <article className="content-card">
            <h2>Mission</h2>
            <p>
              To help businesses recover dues faster and make better
              credit-related decisions using actionable data and proven
              collection processes.
            </p>
          </article>
          <article className="content-card">
            <h2>Vision</h2>
            <p>
              To become a global benchmark in ethical, technology-enabled
              receivables and credit-risk management solutions.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container two-column">
          <article className="content-card">
            <h2>Company Background / Story</h2>
            <p>
              Built on years of operational recovery experience, we have evolved
              into a multi-service platform that combines field expertise with
              structured reporting and client-focused engagement.
            </p>
          </article>
          <article className="content-card">
            <h2>Leadership & Core Values</h2>
            <p>
              Our team values transparency, accountability, compliance, and
              long-term partnership. Leadership and team details can be inserted
              here once finalized.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
