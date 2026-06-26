import { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import API from "../services/api";

const SelectSeats = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Pichli screen (SelectTheatre) se bheja hua data dynamic access kiya
  const { date, time, theatre, format } = location.state || {
    date: "Friday, October 10",
    time: "10:00 AM",
    theatre: "The Grandview",
    format: "2D",
  };

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Figma ke layout ke mutabik default selected seats state track kiya
  const [selectedSeats, setSelectedSeats] = useState(["J9", "J10"]);

  // Rows configuration matrix matching the Figma attachment layout
  const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M"];
  const occupiedSeats = ["H7", "H8", "H9", "H10", "J11", "J12"]; // Grayed out seats from mockup

  useEffect(() => {
    fetchMovieInfo();
  }, [id]);

  const fetchMovieInfo = async () => {
    try {
      setLoading(true);
      const { data } = await API.get(`/movies/${id}`);
      if (data.success) {
        setMovie(data.movie);
      }
    } catch (error) {
      console.log("Error loading seat layout metadata:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSeatClick = (seatId) => {
    if (occupiedSeats.includes(seatId)) return;

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((seat) => seat !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  // Pricing calculus schema mapping
  const ticketPrice = 280; // Per ticket cost matrix base multiplier
  const totalTicketCost = selectedSeats.length * ticketPrice;

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center font-bold text-gray-500">
        Loading seat layouts...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col md:flex-row relative select-none pb-16 md:pb-0">
      
      {/* ========================================================
          LEFT PANEL: Layout Configuration Track
         ======================================================== */}
      <div className="w-full md:w-[65%] p-5 md:p-10 overflow-y-auto max-h-screen scrollbar-none flex flex-col justify-start">
        
        {/* Navigation Action Hooks */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <button 
            onClick={() => navigate(-1)} 
            className="text-sm font-bold text-gray-500 hover:text-black flex items-center gap-1 transition cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            Back
          </button>
          <span className="text-sm font-bold text-gray-400 hidden md:inline-block">Step 2 of 4</span>
          <button onClick={() => navigate("/")} className="text-sm font-bold text-gray-400 hover:text-gray-600">
            Cancel
          </button>
        </div>

        {/* Dynamic Linear Progress Ribbon Line */}
        <div className="w-full h-1 bg-gray-100 relative rounded-full mt-4">
          <div className="absolute top-0 left-0 w-[55%] h-full bg-[#3A36DB] rounded-full"></div>
        </div>

        {/* Header Metadata specs tracker panel (Figma Exact Match) */}
        <div className="mt-6 flex justify-between items-start">
          <div>
            <h1 className="text-xl font-black text-gray-900 tracking-tight">Select Seats</h1>
            <p className="text-xs font-bold text-gray-400 mt-1">
              Screen 1 • <span className="text-[#3A36DB]">{time}</span>
            </p>
          </div>
          <div className="text-right">
            {/* Dynamic aggregated amount price indicator */}
            <span className="text-lg font-black text-gray-900">₹{totalTicketCost || 0}</span>
            <p className="text-[10px] text-gray-400 font-medium">{selectedSeats.length} Tickets Selected</p>
          </div>
        </div>

        {/* THE CINEMA SCREEN CURVATURE LINE DESIGN SECTION */}
        <div className="mt-8 mb-6 relative flex flex-col items-center">
          <div className="w-full h-1 bg-gradient-to-r from-gray-100 via-gray-300 to-gray-100 rounded-full opacity-70"></div>
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400 mt-2">SCREEN</span>
        </div>

        {/* MAIN SEATING ARRANGEMENT MATRIX GRID LOOP */}
        <div className="overflow-x-auto w-full py-4 scrollbar-none flex justify-center">
          <div className="flex flex-col gap-2 min-w-[340px]">
            {rows.map((row) => {
              // Figma map rule: J,K,L,M have 12 blocks, other elements have 10 blocks matrix pattern
              const seatCount = ["J", "K", "L", "M"].includes(row) ? 12 : 10;
              
              return (
                <div key={row} className="flex items-center gap-3">
                  <span className="w-4 text-xs font-bold text-gray-400 text-center">{row}</span>
                  
                  <div className="flex gap-1.5">
                    {Array.from({ length: seatCount }, (_, i) => {
                      const num = i + 1;
                      const seatId = `${row}${num}`;
                      const isOccupied = occupiedSeats.includes(seatId);
                      const isSelected = selectedSeats.includes(seatId);

                      return (
                        <button
                          key={seatId}
                          disabled={isOccupied}
                          onClick={() => handleSeatClick(seatId)}
                          className={`w-6 h-6 rounded-md text-[9px] font-black flex items-center justify-center border transition-all duration-150 cursor-pointer ${
                            isOccupied
                              ? "bg-[#A5ADC6]/40 border-transparent text-white cursor-not-allowed"
                              : isSelected
                              ? "bg-[#3A36DB] border-[#3A36DB] text-white shadow-xs font-black"
                              : "bg-white border-gray-100 text-gray-500 hover:border-gray-400"
                          }`}
                        >
                          {num}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* STATUS SPECIFICATIONS FOOTER CAPTIONS MAP */}
        <div className="flex justify-center items-center gap-6 mt-6 text-[11px] font-bold text-gray-400 pt-4 border-t border-gray-50">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded border border-gray-200 bg-white"></span>
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-[#A5ADC6]/40"></span>
            <span>Occupied</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-[#3A36DB]"></span>
            <span>Selected</span>
          </div>
        </div>

        {/* PRIMARY CHECKOUT STEP INTERFACES NAVIGATION BUTTON */}
        <div className="mt-8">
          <button
            disabled={selectedSeats.length === 0}
            /* Click karne par data layers (seats arrays, cost calculus matrices) context data summary layout par pass honge */
            onClick={() => navigate(`/booking-summary/${id}`, {
              state: {
                selectedSeats,
                totalTicketCost,
                date,
                time,
                theatre,
                format
              }
            })}
            className={`w-full py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-md transition text-white cursor-pointer ${
              selectedSeats.length === 0 ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none" : "bg-[#3A36DB] hover:bg-[#2b27b8]"
            }`}
          >
            View Booking Summary
          </button>
        </div>

      </div>

      {/* RIGHT PANEL (Desktop Only Artwork Viewport) */}
      <div className="hidden md:block w-[35%] h-screen relative overflow-hidden sticky top-0 shrink-0">
        <img 
          src={movie?.backdrop_path ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}` : "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&q=80"} 
          alt="Backdrop" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
        <div className="absolute bottom-12 left-10 text-white p-2">
          <h2 className="text-3xl font-black uppercase tracking-wide">{movie?.title}</h2>
          <p className="text-sm text-gray-300 mt-2 max-w-xs line-clamp-3 opacity-90">{movie?.overview}</p>
        </div>
      </div>

    </div>
  );
};

export default SelectSeats;