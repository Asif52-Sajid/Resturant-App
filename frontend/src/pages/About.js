import React from 'react';
import AboutHero from '../components/AboutHero';
import AboutSection from '../components/AboutSection';
import Booking from '../components/Booking';
import './Home.css'; 

const About = () => {
  return (
    <div className="about-page">
      <AboutHero />
      <AboutSection />
      {/* <ReservationSection /> */}
      <section className="home-reservation-bg">
        <div className="reservation-overlay">
          <Booking />
        </div>
      </section>
    </div>
  );
};

export default About;