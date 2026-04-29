import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Column 1: About */}
        <div className="footer-col">
          <h3>Feliciano</h3>
          <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. [cite: 52, 53, 54]</p>
        </div>

        {/* Column 2: Open Hours */}
        <div className="footer-col">
          <h3>Open Hours</h3>
          <ul className="hours-list">
            <li><span>Monday</span> <span>9:00 - 24:00 [cite: 57, 58]</span></li>
            <li><span>Tuesday</span> <span>9:00 - 24:00 [cite: 59, 60]</span></li>
            <li><span>Wednesday</span> <span>9:00 - 24:00 [cite: 61, 62]</span></li>
            <li><span>Thursday</span> <span>9:00 - 24:00 [cite: 63, 64]</span></li>
            <li><span>Friday</span> <span>9:00 - 02:00 [cite: 65, 66]</span></li>
            <li><span>Saturday</span> <span>9:00 - 02:00 [cite: 67, 68]</span></li>
            <li><span>Sunday</span> <span>9:00 - 02:00 [cite: 69, 70]</span></li>
          </ul>
        </div>

        {/* Column 3: Newsletter */}
        <div className="footer-col">
          <h3>Newsletter</h3>
          <p>Far far away, behind the word mountains, far from the countries. [cite: 77]</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter email address" required /> [cite: 78]
            <button type="submit">Subscribe</button> [cite: 79]
          </form>
        </div>

      </div>

      <div className="footer-bottom">
        <p>Copyright ©2026 All rights reserved | This template is made with ❤️ by ASIF</p>
      </div>
    </footer>
  );
};

export default Footer;