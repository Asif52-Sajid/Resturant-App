import React, { useState } from 'react';
import axios from 'axios';
import './Booking.css';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: 1
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://127.0.0.1:5000/api/bookings', formData);
      alert("Success: " + response.data.message);
    } catch (error) {
      alert("Connection failed. Is your backend server running?");
    }
  };

  return (
    <div className="booking-card">
      <span className="booking-subheading">Book a table</span>
      <h2 className="booking-title">Make Reservation</h2>
      
      <form onSubmit={handleSubmit} className="booking-form-grid">
        <div className="input-group">
          <label>Name</label>
          <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Phone</label>
          <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Date</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Time</label>
          <input type="time" name="time" value={formData.time} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Person</label>
          <select name="guests" value={formData.guests} onChange={handleChange}>
            {[1, 2, 3, 4, 5, 6].map(num => (
              <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'Persons'}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="book-now-btn">Make a Reservation</button>
      </form>
    </div>
  );
};

export default Booking;