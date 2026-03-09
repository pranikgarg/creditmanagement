import { NavLink } from "react-router-dom";
import { navLinks, officeInfo } from "../data/siteData";

function SiteLayout({ children }) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <NavLink className="logo" to="/">
            Company Logo
          </NavLink>
          <nav className="main-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <section>
            <h3>Quick Links</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to}>{link.label}</NavLink>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Contact Info</h3>
            <p>{officeInfo.address}</p>
            <p>{officeInfo.phone}</p>
            <p>{officeInfo.email}</p>
          </section>
          <section>
            <h3>Follow Us</h3>
            <ul>
              <li>
                <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://x.com" target="_blank" rel="noreferrer">
                  X (Twitter)
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
                  Facebook
                </a>
              </li>
            </ul>
          </section>
        </div>
      </footer>
    </div>
  );
}

export default SiteLayout;
