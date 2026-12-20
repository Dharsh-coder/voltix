
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-brand">
          <h2>VOLTIX <span>⚡</span></h2>
          <p>Power Your Next Move.</p>
          <p className="footer-description">
            Your destination for powerful laptops
            and reliable tech services.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/laptops">Laptops</Link>
          <Link to="/services">Services</Link>
          <Link to="/cart">My Cart</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email: support@voltix.demo</p>
          <p>Customer Support</p>
          <p>Mon - Sat | 9 AM - 6 PM</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 VOLTIX. All rights reserved.</p>
        <p>Built with ⚡ for technology lovers.</p>
      </div>
    </footer>
  );
}

export default Footer;
