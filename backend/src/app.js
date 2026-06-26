const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./db/db");

const movieRoutes = require("./routes/movie.routes");
const bookingRoutes = require("./routes/booking.routes");
const authRoutes = require("./routes/auth.routes");
const paymentRoutes = require("./routes/payment.routes");




dotenv.config();

const app = express();

// Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/movies", movieRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/payment", paymentRoutes);


app.use("/api/auth", authRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Movie Ticket Booking API Running...");
});

module.exports = app;