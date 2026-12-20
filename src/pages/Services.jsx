
import { useState } from "react";
import "./Services.css";

function Services() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    laptop: "",
    service: "",
    description: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      laptop: "",
      service: "",
      description: ""
    });
  };

  return (
    <div className="services-page">

      <div className="service-heading">
        <p>VOLTIX SUPPORT CENTER</p>
        <h1>Need a <span>Fix?</span></h1>
        <h4>Tell us what's wrong. We'll help you get back on track.</h4>
      </div>

      <div className="service-container">

        <div className="service-info">
          <h2>Expert Care for Your Laptop.</h2>
          <p>
            From hardware repairs to software issues,
            Voltix is here to help keep your laptop running smoothly.
          </p>

          <div className="service-benefit">
            <span>⚡</span>
            <div>
              <h3>Quick Assistance</h3>
              <p>Get help with your laptop issues.</p>
            </div>
          </div>

          <div className="service-benefit">
            <span>🛠️</span>
            <div>
              <h3>Reliable Repairs</h3>
              <p>Support for hardware and software problems.</p>
            </div>
          </div>

          <div className="service-benefit">
            <span>💬</span>
            <div>
              <h3>Customer Support</h3>
              <p>We're ready to understand your needs.</p>
            </div>
          </div>
        </div>

        <div className="service-form-box">
          <h2>Service Request</h2>
          <p>Fill in the details below.</p>

          {submitted && (
            <div className="success-message">
              ✓ Your service request has been submitted successfully!
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit number"
                  pattern="[0-9]{10}"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Laptop Brand / Model</label>
              <input
                type="text"
                name="laptop"
                placeholder="e.g. HP Pavilion, Dell Inspiron"
                value={formData.laptop}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Service Type</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                <option>General Repair</option>
                <option>Screen Replacement</option>
                <option>Keyboard Replacement</option>
                <option>OS Installation</option>
                <option>RAM / SSD Upgrade</option>
                <option>Virus Removal</option>
                <option>General Maintenance</option>
              </select>
            </div>

            <div className="form-group">
              <label>Describe Your Problem</label>
              <textarea
                name="description"
                placeholder="Explain the issue you're facing..."
                rows="4"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="submit-service">
              Submit Request →
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}

export default Services;
