import React from 'react';
import Booking from '../components/Booking';

const BookingApp = () => {
  return (
    <div className="home-page">
      <section className="home-reservation-bg">
        <div className="reservation-overlay">
          <Booking />
        </div>
      </section>
    </div>
  );
};

export default BookingApp ;