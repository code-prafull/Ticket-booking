import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Loader from "./components/Loader";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import SelectTheatre from "./pages/SelectTheatre";
import BookingSummary from "./pages/BookingSummery";
import Payment from "./pages/Payment";
import BookingSuccess from "./pages/BookingSuccess";

function App() {
  const { loading, isAuthenticated } = useAuth();

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      {/* Navbar only after login */}

      <Routes>
        {/* ================= Public Routes ================= */}
        {!isAuthenticated ?
          <>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        : <>
            {/* ================= Protected Routes ================= */}

            <Route path="/" element={<Navigate to="/home" replace />} />

            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />

            <Route
              path="/movie/:id"
              element={
                <ProtectedRoute>
                  <MovieDetails />
                </ProtectedRoute>
              }
            />

            <Route
              path="/theatre/:movieId"
              element={
                <ProtectedRoute>
                  <div>Theatre Page</div>
                </ProtectedRoute>
              }
            />

            <Route
  path="/movie/:id"
  element={
    <ProtectedRoute>
      <MovieDetails />
    </ProtectedRoute>
  }
/>

<Route
  path="/payment"
  element={
    <ProtectedRoute>
      <Payment />
    </ProtectedRoute>
  }
/>

<Route path="/booking-success" element={<BookingSuccess />} />

            <Route
              path="/showtime/:movieId"
              element={
                <ProtectedRoute>
                  <div>ShowTime Page</div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/seats/:showtimeId"
              element={
                <ProtectedRoute>
                  <div>Seat Selection</div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <div>Checkout</div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/payment"
              element={
                <ProtectedRoute>
                  <div>Payment</div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/booking-success"
              element={
                <ProtectedRoute>
                  <div>Booking Success</div>
                </ProtectedRoute>
              }
            />

            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/select-theatre/:id" element={<SelectTheatre />} />

            <Route path="/select-theatre/:id" element={<SelectTheatre />} />

            <Route path="/booking-summary/:id" element={<BookingSummary />} />

            {/* Unknown route */}
            <Route path="*" element={<Navigate to="/home" replace />} />
          </>

          
        }
      </Routes>
    </>
  );
}

export default App;
