import React from 'react';
import './ContactForm.css';

const ContactForm = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-grid">

          {/* Hero Section */}
          <div className="about-page">
            <section
              className="about-hero"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/images/menu-img1.jpg')",
              }}
            >
              <div className="about-hero-content">
                <h1>Contact Us</h1>
                <div className="breadcrumbs">
                  <span>HOME</span> {'>'} <span>CONTACT US</span>
                </div>
              </div>
            </section>
          </div>

          {/* Left Side: Form */}
          <div className="form-column">
            <h2 className="section-title">Contact Us</h2>
            <form className="main-contact-form">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <input type="text" placeholder="Subject" />
              <textarea placeholder="Message" rows="5"></textarea>
              <button type="submit" className="gold-btn">
                Send Message
              </button>
            </form>
          </div>

          {/* Right Side: Info */}
          <div className="info-column">
            <h2 className="section-title">Contact Information</h2>
            <div className="info-block">
              <p>
                <strong>Address:</strong> 198 West 21th Street, Suite 721 New York
                NY 10016
              </p>
              <p>
                <strong>Phone:</strong> + 1235 2355 98
              </p>
              <p>
                <strong>Email:</strong> info@yoursite.com
              </p>
              <p>
                <strong>Website:</strong> yoursitename.com
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;