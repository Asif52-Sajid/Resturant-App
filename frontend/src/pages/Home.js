import React from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import Services from '../components/Services';
import MenuSpecialties from '../components/MenuSpecialties';
import Booking from '../components/Booking';
import './Home.css'; 

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <AboutSection />
      <Services />
      <MenuSpecialties />
      <section className="home-reservation-bg">
        <div className="reservation-overlay">
          <Booking />
        </div>
      </section>
    </div>
  );
};

export default Home;