import { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import API from "../api/axios";

const BookingSummary = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Navigation state se values unpack kiye
  const { selectedSeats, totalTicketCost, time, theatre, format, date } =
    location.state || {
      selectedSeats: ["J9", "J10"],
      totalTicketCost: 560,
      time: "10:00 AM",
      theatre: "The Grandview",
      format: "2D",
      date: "Friday, October 10",
    };

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false); // Payment loading handler state

  const ticketCount = selectedSeats.length;
  const bookingFee = 20;
  const absoluteFinalTotal = totalTicketCost + bookingFee;

  useEffect(() => {
    fetchMovieSummary();
    loadRazorpayScript(); // 1. Razorpay script load handler trigger kiya
  }, [id]);

  // Razorpay Checkout library inject karne ka public CDN hook loader
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const fetchMovieSummary = async () => {
    try {
      setLoading(true);
      const { data } = await API.get(`/movies/${id}`);
      if (data.success) {
        setMovie(data.movie);
      }
    } catch (error) {
      console.log("Error loading summary header:", error);
    } finally {
      setLoading(false);
    }
  };

  // ================= MAIN RAZORPAY HANDLER SYSTEM =================
  const handlePaymentFlow = async () => {
    try {
      setPaying(true);

      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
        alert("Razorpay SDK failed to load. Are you online?");
        setPaying(false);
        return;
      }

      // Step A: Backend se order create kiya (Amount paise me bhejte hain isliye * 100)
      // ⚠️ Apne exact backend route URL string ko badal lena yahan agar alag ho to
      const orderPayload = {
        amount: absoluteFinalTotal,
        movieId: id,
        seats: selectedSeats,
        theatre,
        time,
        date,
      };

      //const { data } = await API.post("/payments/order", orderPayload);
      const { data } = await API.post("/payment/create-order", {
  amount: absoluteFinalTotal,
});

      if (!data || !data.success) {
        alert("Server failed to initiate order context setup.");
        setPaying(false);
        return;
      }

      // Step B: Razorpay Standard Modal Configuration Options Options Setup
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID, // Backend agar keyId bhej raha h toh dynamic aayega
        amount: data.order.amount,
        currency: data.order.currency || "INR",
        name: "CREATIVE SHOW",
        description: `Booking for ${movie?.title || "Movie Ticket"}`,
        image: "https://image.tmdb.org/t/p/w200" + movie?.poster_path,
        order_id: data.order.id, // Razorpay dynamic order token reference key
        handler: async function (response) {
          // Step C: Payment successful hone par instant verification check trigger kiya
          try {
            const verificationPayload = {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              bookingDetails: orderPayload, // Success hone par backend me ticket save krne ke liye payload
            };

            const verifyRes = await API.post(
  "/payment/verify",
  verificationPayload
);

            if (verifyRes.data.success) {
              // Ticket confirmed route screen mapping redirection parameters list tracker
              navigate("/booking-success", {
                state: {
                  bookingId: verifyRes.data.bookingId,
                  movie: movie?.title,
                  seats: selectedSeats,
                },
              });
            } else {
              alert("Payment verification security check matrix failed.");
            }
          } catch (verifyErr) {
            console.log("Verification error path:", verifyErr);
            alert("Error updating order statuses records layers.");
          }
        },
        prefill: {
          name: "User Name",
          email: "user@example.com",
          contact: "9999999999",
        },
        notes: {
          address: `${theatre}, ${time}, ${date}`,
        },
        theme: {
          color: "#3A36DB", // Figma theme colour compatibility branding matching
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      console.log("Razorpay workflow initialization crash error:", err);
      alert("Something went wrong initializing the checkout interface.");
    } finally {
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center font-bold text-gray-500">
        Generating booking summary...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFBFD] font-sans text-gray-900 flex flex-col md:flex-row relative select-none pb-16 md:pb-0">
      {/* LEFT PANEL */}
      <div className="w-full md:w-[60%] p-5 md:p-10 overflow-y-auto max-h-screen flex flex-col justify-between bg-white shadow-xs">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <button
              onClick={() => navigate(-1)}
              className="text-sm font-bold text-gray-500 hover:text-black flex items-center gap-1 transition cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
              Back
            </button>
            <span className="text-sm font-bold text-gray-400 hidden md:inline-block">
              Step 3 of 4
            </span>
            <button
              onClick={() => navigate("/")}
              className="text-sm font-bold text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="w-full h-1 bg-gray-100 relative rounded-full mt-4">
            <div className="absolute top-0 left-0 w-[75%] h-full bg-[#3A36DB] rounded-full"></div>
          </div>

          <h1 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight mt-6 md:mt-8">
            Booking Summary
          </h1>

          <div className="w-full h-48 md:h-64 rounded-2xl overflow-hidden relative mt-4 shadow-sm bg-gray-100">
            <img
              src={
                movie?.backdrop_path ?
                  `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
                : "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=800&q=80"
              }
              alt={movie?.title || "Movie Backdrop"}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">
                {movie?.title}
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs md:text-sm text-gray-400 mt-1.5 font-medium">
                <span className="flex items-center gap-1">🏢 {theatre}</span>
                <span className="flex items-center gap-1">📅 {date}</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-center text-sm font-bold text-gray-800 gap-3">
                <span className="text-gray-900">Screen 1</span>
                <span className="bg-[#3A36DB]/5 text-[#3A36DB] px-2.5 py-1 rounded-md text-xs font-black">
                  {time}
                </span>
                <span className="text-gray-400 font-medium text-xs">
                  {format}
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm font-bold text-gray-800">
                <span className="text-gray-400 font-medium text-xs">Seats</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSeats.map((seat) => (
                    <span
                      key={seat}
                      className="bg-indigo-50 border border-indigo-100 text-[#3A36DB] px-2.5 py-0.5 rounded-md text-xs font-black"
                    >
                      {seat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-gray-100 space-y-3">
              <div className="flex justify-between items-center text-sm font-medium text-gray-500">
                <span>{ticketCount}x Tickets</span>
                <span className="font-bold text-gray-800">
                  ₹{totalTicketCost}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium text-gray-500">
                <span>Booking Fee</span>
                <span className="font-bold text-gray-800">₹{bookingFee}</span>
              </div>

              <div className="pt-3 border-t border-dashed border-gray-200 flex justify-between items-center">
                <span className="text-base font-black text-gray-900">
                  Total
                </span>
                <span className="text-lg font-black text-[#3A36DB]">
                  ₹{absoluteFinalTotal}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Updated Payment Handler Button Event Link */}
        <div className="mt-8">
          <button
            disabled={paying}
            onClick={handlePaymentFlow} // 👈 Razorpay checkout popup initialization flow line call link
            className={`w-full text-white py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-md transition active:scale-99 cursor-pointer text-center ${
              paying ?
                "bg-gray-400 cursor-not-allowed shadow-none animate-pulse"
              : "bg-[#3A36DB] hover:bg-[#2b27b8]"
            }`}
          >
            {paying ? "Processing Secure Payment..." : "Proceed to Payment"}
          </button>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="hidden md:block w-[40%] h-screen relative overflow-hidden sticky top-0 shrink-0">
        <img
          src={
            movie?.poster_path ?
              `https://image.tmdb.org/t/p/original${movie.poster_path}`
            : "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&q=80"
          }
          alt="Visual Poster"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute bottom-12 left-10 text-white p-2">
          <h2 className="text-3xl font-black uppercase tracking-wide">
            {movie?.title}
          </h2>
          <p className="text-sm text-gray-300 mt-2 max-w-sm line-clamp-2">
            {movie?.overview}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
