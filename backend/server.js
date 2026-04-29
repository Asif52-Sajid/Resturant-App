const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// MIDDLEWARE: Allows the server to understand JSON and talk to the frontend
app.use(cors());
app.use(express.json());

// DATABASE CONNECTION: Connecting to your local MongoDB
// 'restaurantDB' is the name the database will have inside MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/resturant-app')
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// THE BLUEPRINT (Schema): What information does a booking need?
const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  date: String,
  time: String,
  guests: Number,
  createdAt: { type: Date, default: Date.now }
});

// THE MODEL: The tool we use to save data
const Booking = mongoose.model('Booking', bookingSchema);

// THE ROUTE: This is the "Post Office". When the React form sends data, it comes here.
app.post('/api/bookings', async (req, res) => {
  try {
    const newBooking = new Booking(req.body); // Create a booking from the form data
    await newBooking.save();                 // Save it to MongoDB
    res.status(201).json({ message: "Booking Confirmed! See you soon." });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong on our end." });
  }
});

// START THE SERVER
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});