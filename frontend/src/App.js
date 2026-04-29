import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 1. Import Components (Fixed parts)
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// 2. Import Pages (Changing parts)
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Booking from './pages/Booking';
import Contact from './pages/Contact';


import './App.css';

function App() {
  return (
    <Router>
      <div className="App">

        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;