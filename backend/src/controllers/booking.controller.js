const Booking = require("../models/booking.model");

// Create Booking
const createBooking = async (req, res) => {
  try {
    const { movie, userName, email, seats, totalPrice } = req.body;

    // Check if seats are already booked
    const alreadyBooked = await Booking.findOne({
      movie,
      seats: { $in: seats },
      bookingStatus: "Booked",
    });

    if (alreadyBooked) {
      return res.status(400).json({
        success: false,
        message: "One or more seats are already booked",
      });
    }

    const booking = await Booking.create({
      movie,
      userName,
      email,
      seats,
      totalPrice,
    });

    res.status(201).json({
      success: true,
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Bookings
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("movie");

    res.status(200).json({
      success: true,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createBooking,
  getBookings,
};