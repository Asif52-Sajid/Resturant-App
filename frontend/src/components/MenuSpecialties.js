import React, { useState } from 'react';
import './MenuSpecialties.css';

const MenuSpecialties = () => {
  const menuItems = [
    // LUNCH
    { id: 1, name: "Grilled Beef", price: "$29", category: "Lunch", desc: "Meat, Potatoes, Rice", img: "/images/menu-img1.jpg" },
    { id: 2, name: "Lunch Chicken", price: "$22", category: "Lunch", desc: "Herb Roasted", img: "/images/lunch-item2.jpg" },
    { id: 3, name: "Barger", price: "$10", category: "Lunch", desc: "Beef Burger", img: "/images/lunch-item3.jpg" },
    { id: 4, name: "Salad", price: "$10", category: "Lunch", desc: "Vegetables Salad", img: "/images/menu-img3.jpg" },
    
    // DINNER
    { id: 5, name: "Noodles", price: "$15", category: "Dinner", desc: "Noodles, Asparagus", img: "/images/dinner-item1.jpg" },
    { id: 6, name: "Boiled Eggs", price: "$05", category: "Dinner", desc: "Fresh Boiled Eggs", img: "/images/dinner-item2.jpg" },
    
    // DRINKS
    { id: 7, name: "Orange Sunbeam", price: "$5", category: "Drinks", desc: "Fresh Squeezed Orange", img: "/images/drinks-img1.jpg" },

    { id: 8, name: "Lemon Mocha", price: "$5", category: "Drinks", desc: "Fresh Mocha", img: "/images/drinks-img2.jpg" },
    
    // DESSERTS
    { id: 9, name: "Strawbery Lava", price: "$11", category: "Desserts", desc: "Strawbery Cake", img: "/images/deserts-img1.jpg" },

    { id: 10, name: "Strawbery Deserts", price: "$10", category: "Desserts", desc: "Deserts", img: "/images/deserts-img2.jpg" },

    { id: 11, name: "Browine Cakes", price: "$07", category: "Desserts", desc: "Cake", img: "/images/deserts-img3.jpg" },
    
    // WINE
    { id: 12, name: "House Red Wine", price: "$18", category: "Wine", desc: "Vintage Cabernet", img: "/images/wine1.jpg" },
  ];

  const [activeCategory, setActiveCategory] = useState('Best');
  const categories = ['Best', 'Lunch', 'Dinner', 'Drinks', 'Desserts', 'Wine'];

  // --- NEW LOGIC START ---
  let filteredItems;

  if (activeCategory === 'Best') {
    // This creates a list by taking only the FIRST item found for every category
    filteredItems = categories
      .filter(cat => cat !== 'Best') // Skip the 'Best' tab itself
      .map(cat => menuItems.find(item => item.category === cat)) // Find 1 item from each
      .filter(item => item !== undefined); // Remove any empty results
  } else {
    // Normal filtering for specific categories
    filteredItems = menuItems.filter(item => item.category === activeCategory);
  }
  // --- NEW LOGIC END ---

  return (
    <section className="menu-section">
      <div className="menu-container">
        <div className="menu-header">
          <span className="subheading">Specialties</span>
          <h2 className="heading">Our Menu</h2>
        </div>
        
        <div className="menu-tabs">
          {categories.map((cat) => (
            <button 
              key={cat}
              className={activeCategory === cat ? "active" : ""}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="menu-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="menu-item">
              <div 
                className="menu-img" 
                style={{ backgroundImage: `url(${item.img})` }}
              ></div>
              <div className="menu-content">
                <div className="menu-info">
                  <h3>{item.name}</h3>
                  <span className="price">{item.price}</span>
                </div>
                <p>{item.desc}</p>
                <button className="order-btn">Order Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSpecialties;