import React from 'react';
import './AboutHero.css';

const AboutHero = () => {
  return (
    <div className="about-page">
      <section className="about-hero" style={{ 
        backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/images/menu-img1.jpg')" 
      }}>
        <div className="about-hero-content">
          <h1>About</h1>
          <div className="breadcrumbs">
            <span>HOME</span> {'>'} <span>ABOUT</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutHero;