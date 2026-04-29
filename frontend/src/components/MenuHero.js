import React from 'react';
import './MenuHero.css';

const MenuHero = () => {
  return (
    <div className="about-page">
      <section className="menu-hero" style={{ 
        backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/images/menu-img3.jpg')" 
      }}>
        <div className="menu-hero-content">
          <h1>Specialities</h1>
          <div className="breadcrumbs">
            <span>HOME</span> {'>'} <span>MENU</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MenuHero;