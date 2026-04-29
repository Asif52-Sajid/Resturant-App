import React from 'react';
import MenuHero from '../components/MenuHero';
import MenuSpecialties from '../components/MenuSpecialties';

const Menu = () => {
  return (
    <div className="about-page">
      <MenuHero />
      <MenuSpecialties />
    </div>
  );
};

export default Menu;