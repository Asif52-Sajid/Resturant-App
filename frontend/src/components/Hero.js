import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const sliderImages = [
    '/images/hero-img1.jpg',
    '/images/menu-img1.jpg',
    '/images/menu-img3.jpg',
    '/images/dinner-item1.jpg',
    '/images/deserts-img2.jpg',
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide logic: changes image every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === sliderImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [sliderImages.length]);

  return (
    <section 
      className="hero" 
      style={{ 
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${sliderImages[currentIndex]})` 
      }}
    >
      <div className="hero-container">
        <div className="hero-content">
          <span className="subheading">Feliciano</span>
          <h1 className="main-heading">Delicious Specialties</h1>
          <p className="sub-heading" >Best Restaurant in Town</p>
        </div>
      </div>

      <div className="featured-items">
        <div className="f-item">
          <div className="f-img" style={{ backgroundImage: "url('/images/menu-img1.jpg')" }}></div>
          <h3>Grilled Beef</h3>
          <p>Meat, Potato, Rice, Tomatoe </p>
        </div>

        <div className="f-item">
          <div className="f-img" style={{ backgroundImage: "url('/images/dinner-item1.jpg')" }}></div>
          <h3>Noodles</h3>
          <p>Noodles, Asparagus</p>
        </div>

        <div className="f-item">
          <div className="f-img" style={{ backgroundImage: "url('/images/menu-img3.jpg')" }}></div>
          <h3>Salad</h3>
          <p>Vegetables Salad</p>
        </div>

        <div className="f-item">
          <div className="f-img" style={{ backgroundImage: "url('/images/deserts-img1.jpg')" }}></div>
          <h3>Strawbery Lava</h3>
          <p>Strawbery Cake</p>
        </div>
        {/* Repeat for others */}
      </div>


    </section>
  );
};

export default Hero;