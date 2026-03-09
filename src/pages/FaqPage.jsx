import FaqAccordion from "../components/FaqAccordion";
import { faqs } from "../data/siteData";

function FaqPage() {
  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <p className="eyebrow">Frequently Asked Questions</p>
          <h1>Common Questions About Our Services</h1>
          <p className="lead">
            Browse quick answers to understand onboarding, coverage, and service
            engagement better.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </div>
  );
}

export default FaqPage;
