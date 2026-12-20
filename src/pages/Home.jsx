
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">NEXT GENERATION COMPUTING</p>

          <h1>
            Power Your
            <br />
            <span>Next Move.</span>
          </h1>

          <p className="hero-description">
            Discover powerful laptops built for gaming,
            productivity and creativity. Find your perfect
            machine with Voltix.
          </p>

          <div className="hero-buttons">
            <Link to="/laptops" className="primary-btn">
              Explore Laptops →
            </Link>

            <Link to="/services" className="secondary-btn">
              Our Services
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=900"
            alt="Premium laptop"
          />
        </div>
      </section>

      <section className="categories">
        <h2>Explore <span>Categories</span></h2>
        <p>Technology for every kind of user.</p>

        <div className="category-grid">
          <div className="category-card">
            <h3>Gaming</h3>
            <p>Unleash your gaming potential.</p>
          </div>

          <div className="category-card">
            <h3>Business</h3>
            <p>Power your professional life.</p>
          </div>

          <div className="category-card">
            <h3>Student</h3>
            <p>Learn, create and achieve more.</p>
          </div>
        </div>
      </section>

      <section className="why-voltix">
        <h2>Why Choose <span>Voltix?</span></h2>

        <div className="features">
          <div>
            <h3>⚡ Quality Products</h3>
            <p>Carefully selected laptop models.</p>
          </div>

          <div>
            <h3>🛠 Expert Services</h3>
            <p>Reliable laptop maintenance and repairs.</p>
          </div>

          <div>
            <h3>💬 Customer Support</h3>
            <p>We're here to help you.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
