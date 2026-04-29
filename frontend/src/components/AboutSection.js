import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* Left Side: Text Content */}
        <div className="about-text">
          <span className="subheading">About</span>
          <h2 className="heading">Feliciano Restaurant</h2>
          <p>
            A small river named Duden flows by their place and supplies it with the necessary regelialia. 
            It is a paradisematic country, in which roasted parts of sentences fly into your mouth.
          </p>
          <div className="contact-info">
            <p>Mon - Fri <strong>8 AM - 11 PM</strong></p>
            <h2 className="phone-number">+1-978-123-4567</h2>
          </div>
        </div>

        {/* Right Side: Statistics Grid */}
        <div className="about-stats">
          <div className="stat-box">
            <h1 className="stat-number">18</h1>
            <p className="stat-label">Years of Experience</p>
          </div>
          <div className="stat-box">
            <h1 className="stat-number">100</h1>
            <p className="stat-label">Menus/Dish</p>
          </div>
          <div className="stat-box">
            <h1 className="stat-number">50</h1>
            <p className="stat-label">Staffs</p>
          </div>
          <div className="stat-box">
            <h1 className="stat-number">15,000</h1>
            <p className="stat-label">Happy Customers</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;