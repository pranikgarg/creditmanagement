import { officeInfo } from "../data/siteData";

function ContactPage() {
  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <p className="eyebrow">Contact Us</p>
          <h1>Let’s Discuss Your Requirements</h1>
          <p className="lead">
            Submit your details and our team will connect with you for next
            steps.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <h2>Enquiry Form</h2>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" placeholder="Your name" />

            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="you@company.com" />

            <label htmlFor="phone">Phone Number</label>
            <input id="phone" name="phone" type="tel" placeholder="+1 000 000 0000" />

            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Write your message" />

            <button className="btn primary" type="submit">
              Submit Enquiry
            </button>
          </form>

          <article className="content-card">
            <h2>Contact Information</h2>
            <p>
              <strong>Office Address:</strong>
              <br />
              {officeInfo.address}
            </p>
            <p>
              <strong>Phone Number:</strong>
              <br />
              {officeInfo.phone}
            </p>
            <p>
              <strong>Email Address:</strong>
              <br />
              {officeInfo.email}
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
