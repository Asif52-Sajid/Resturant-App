import React from 'react';
import './Services.css';
import { FaUtensils, FaBirthdayCake, FaRing, FaBriefcase } from 'react-icons/fa';

const Services = () => {
  const servicesData = [
    {
      id: 1,
      icon: <FaUtensils />,
      title: "Catering Services",
      desc: "A small river named Duden flows by their place and supplies it with the necessary regelialia."
    },
    {
      id: 2,
      icon: <FaBirthdayCake />,
      title: "Birthday Party",
      desc: "Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic."
    },
    {
      id: 3,
      icon: <FaBriefcase />,
      title: "Business Meetings",
      desc: "Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic."
    },
    {
      id: 4,
      icon: <FaRing />,
      title: "Wedding Party",
      desc: "Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic."
    }
  ];

  return (
    <section className="services-section">
      <div className="services-container">
        <div className="services-header">
          <span className="subheading">Services</span>
          <h2 className="heading">Catering Services</h2>
        </div>
        
        <div className="services-grid">
          {servicesData.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;