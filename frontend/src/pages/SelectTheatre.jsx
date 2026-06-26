import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

const FULL_THEATRES_DATA = [
  {
    id: 1,
    name: "The Grandview",
    location: "Camp Aguinaldo, Quezon City",
    priceRange: "₹320 - ₹450",
    initials: "CINEMA",
    timings: ["10:00 AM", "1:30 PM", "4:00 PM", "7:15 PM"],
    formats: ["2D", "3D"]
  },
  {
    id: 2,
    name: "Play Loft",
    location: "Aurora Boulevard, Santa Mesa",
    priceRange: "₹300 - ₹430",
    initials: "PLAY LOFT",
    timings: ["11:00 AM", "2:45 PM", "6:00 PM", "9:30 PM"],
    formats: ["2D"]
  },
];

const DATES_DATA = [
  { day: "Fri", date: "10", fullMonth: "October" },
  { day: "Sat", date: "11", fullMonth: "October" },
  { day: "Sun", date: "12", fullMonth: "October" },
  { day: "Mon", date: "13", fullMonth: "October" },
  { day: "Tue", date: "14", fullMonth: "October" },
  { day: "Wed", date: "15", fullMonth: "October" },
  { day: "Thu", date: "16", fullMonth: "October" },
];

const SelectTheatre = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [movie, setMovie] = useState(null);
  const [selectedDateObj, setSelectedDateObj] = useState(DATES_DATA[0]);
  const [loading, setLoading] = useState(true);

  // Stepper Controller State: 'theatre' | 'schedule' | 'seats'
  const [currentStep, setCurrentStep] = useState("theatre"); 
  
  const [selectedTheatre, setSelectedTheatre] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedFormat, setSelectedFormat] = useState("2D");

  // Seats State Manager
  const [selectedSeats, setSelectedSeats] = useState(["J9", "J10"]); // Figma default
  const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M"];
  const occupiedSeats = ["H7", "H8", "H9", "H10", "J11", "J12"];

  useEffect(() => {
    fetchMovieHeader();
  }, [id]);

  const fetchMovieHeader = async () => {
    try {
      setLoading(true);
      const { data } = await API.get(`/movies/${id}`);
      if (data.success) {
        setMovie(data.movie);
      }
    } catch (error) {
      console.log("Error loading header details:", error);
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

  const ticketPrice = 280;
  const totalTicketCost = selectedSeats.length * ticketPrice;

  // Custom Back Button Navigation Handler
  const handleBackAction = () => {
    if (currentStep === "seats") {
      setCurrentStep("schedule");
    } else if (currentStep === "schedule") {
      setCurrentStep("theatre");
    } else {
      navigate(-1);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center font-bold text-gray-500">
        Loading panel matrix...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col md:flex-row relative select-none pb-24 md:pb-0">
      
      {/* LEFT PANEL */}
      <div className="w-full md:w-[65%] p-5 md:p-10 overflow-y-auto max-h-screen scrollbar-none flex flex-col justify-between">
        
        <div>
          {/* Header Action Controls */}
          <div className="hidden md:flex items-center justify-between pb-6 border-b border-gray-100 mb-6">
            <button 
              onClick={handleBackAction} 
              className="text-sm font-bold text-gray-500 hover:text-black flex items-center gap-1 transition-all cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
              {currentStep === "theatre" && "Back to Movie"}
              {currentStep === "schedule" && "Back to Theatres"}
              {currentStep === "seats" && "Back to Schedule"}
            </button>
            <h1 className="text-xl font-black text-[#3A36DB] tracking-tight">TICKET BOOKING</h1>
          </div>

          {/* Mobile Header Block */}
          <div className="md:hidden h-44 relative overflow-hidden flex flex-col justify-between p-4 text-white rounded-2xl mb-4 shadow-inner">
            <img 
              src={movie?.backdrop_path ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}` : "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&q=80"} 
              alt="Backdrop" 
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10"></div>
            <div className="relative z-20 flex items-center justify-between text-xs font-bold">
              <button onClick={handleBackAction} className="flex items-center gap-0.5 bg-black/30 px-2.5 py-1 rounded-full">← Back</button>
              <button onClick={() => navigate("/")} className="bg-black/30 px-3 py-1 rounded-full">Cancel</button>
            </div>
            <div className="relative z-20">
              <h1 className="text-lg font-black tracking-tight">{movie?.title || "Meg 2: The Trench"}</h1>
              <p className="text-[11px] text-gray-300">{movie?.genres ? movie.genres.map(g => g.name).join(", ") : "Action, Sci-fi, Horror"}</p>
            </div>
          </div>

          {/* Progress Ribbon Timeline Line Indicator */}
          <div className="w-full h-1 bg-gray-100 relative rounded-full">
            <div 
              className="absolute top-0 left-0 h-full bg-[#3A36DB] rounded-full transition-all duration-300"
              style={{ 
                width: currentStep === "theatre" ? "20%" : currentStep === "schedule" ? "50%" : "80%" 
              }}
            ></div>
          </div>

          {/* ================= STEP 1: SELECT THEATRE ================= */}
          {currentStep === "theatre" && (
            <div className="mt-6 md:mt-8 animate-fadeIn">
              <h2 className="text-base md:text-xl font-black text-gray-900 tracking-tight">Select Movie Theatre</h2>
              
              <div className="flex gap-2.5 mt-4 overflow-x-auto pb-2 scrollbar-none">
                {DATES_DATA.map((item) => {
                  const isSelected = selectedDateObj.date === item.date;
                  return (
                    <button
                      key={item.date}
                      onClick={() => setSelectedDateObj(item)}
                      className={`flex flex-col items-center justify-center min-w-[48px] h-14 rounded-xl border transition-all duration-200 cursor-pointer ${
                        isSelected ? "bg-[#3A36DB] border-[#3A36DB] text-white shadow-md shadow-[#3A36DB]/20" : "bg-white border-gray-100 text-gray-400 hover:border-gray-300"
                      }`}
                    >
                      <span className={`text-[10px] font-bold ${isSelected ? "text-indigo-200" : "text-gray-400"}`}>{item.day}</span>
                      <span className="text-sm font-black mt-0.5">{item.date}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                {FULL_THEATRES_DATA.map((theatre) => {
                  const isTheatreActive = selectedTheatre?.id === theatre.id;
                  return (
                    <div 
                      key={theatre.id} 
                      onClick={() => setSelectedTheatre(theatre)}
                      className={`flex items-center p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                        isTheatreActive ? "border-[#3A36DB] bg-[#3A36DB]/5" : "border-gray-100 bg-[#FAFBFD] hover:border-gray-200"
                      }`}
                    >
                      <div className="w-12 h-12 bg-white rounded-xl border border-gray-100 flex items-center justify-center text-[9px] font-black text-gray-500 p-1 text-center shrink-0 uppercase">
                        {theatre.initials}
                      </div>
                      <div className="ml-4 flex-1 min-w-0">
                        <h3 className="font-bold text-sm text-gray-900 leading-tight truncate">{theatre.name}</h3>
                        <p className="text-[11px] text-gray-400 mt-1 truncate">📍 {theatre.location}</p>
                        <p className="text-xs font-bold text-gray-700 mt-1">{theatre.priceRange}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= STEP 2: CHOICE SCHEDULE ================= */}
          {currentStep === "schedule" && (
            <div className="mt-6 md:mt-8 animate-fadeIn space-y-6">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-[10px] bg-[#3A36DB]/10 text-[#3A36DB] px-2.5 py-1 rounded-md font-bold uppercase">🏢 {selectedTheatre?.name}</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded-md font-bold uppercase">📅 {selectedDateObj.day}, {selectedDateObj.fullMonth} {selectedDateObj.date}</span>
              </div>

              <div>
                <h2 className="text-lg md:text-2xl font-black text-gray-900 tracking-tight">Select Choice Schedule</h2>
                <p className="text-xs text-gray-400 mt-0.5">Choose your format and preferred timeline slot</p>
              </div>

              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-400 mb-3">Choose Format</h3>
                <div className="flex gap-3">
                  {selectedTheatre?.formats.map((format) => (
                    <button
                      key={format}
                      onClick={() => setSelectedFormat(format)}
                      className={`w-14 h-10 text-xs font-black border rounded-xl transition-all duration-150 cursor-pointer ${
                        selectedFormat === format ? "border-[#3A36DB] text-[#3A36DB] bg-[#3A36DB]/5" : "border-gray-200 text-gray-400"
                      }`}
                    >
                      {format}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-400 mb-3">Available Timings</h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {selectedTheatre?.timings.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`font-bold text-xs py-3 rounded-xl transition border text-center cursor-pointer ${
                        selectedTime === time ? "bg-[#3A36DB] border-[#3A36DB] text-white shadow-md font-black" : "bg-white border-gray-100 text-gray-600"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= STEP 3: SEAT SELECTION LAYOUT MATRIX ================= */}
          {currentStep === "seats" && (
            <div className="mt-6 md:mt-8 animate-fadeIn">
              <div className="flex flex-wrap gap-2 items-center mb-4">
                <span className="text-[10px] bg-[#3A36DB]/10 text-[#3A36DB] px-2.5 py-1 rounded-md font-bold uppercase">🏢 {selectedTheatre?.name}</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-md font-bold uppercase">📅 {selectedDateObj.date} Oct</span>
                <span className="text-[10px] bg-amber-50 text-amber-600 px-2.5 py-1 rounded-md font-bold uppercase">🕒 {selectedTime}</span>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight">Select Seats</h1>
                  <p className="text-xs font-bold text-gray-400 mt-1">Screen 1 • {selectedFormat}</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-gray-900">₹{totalTicketCost || 0}</span>
                  <p className="text-[10px] text-gray-400 font-medium">{selectedSeats.length} Selected</p>
                </div>
              </div>

              <div className="mt-6 mb-6 relative flex flex-col items-center">
                <div className="w-full h-1 bg-gradient-to-r from-gray-100 via-gray-300 to-gray-100 rounded-full opacity-70"></div>
                <span className="text-[10px] font-bold tracking-[0.3em] text-gray-400 mt-2">SCREEN</span>
              </div>

              <div className="overflow-x-auto w-full py-2 scrollbar-none flex justify-center">
                <div className="flex flex-col gap-1.5 min-w-[340px]">
                  {rows.map((row) => {
                    const seatCount = ["J", "K", "L", "M"].includes(row) ? 12 : 10;
                    return (
                      <div key={row} className="flex items-center gap-3">
                        <span className="w-4 text-xs font-bold text-gray-400 text-center">{row}</span>
                        <div className="flex gap-1">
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
                                className={`w-6 h-6 rounded-md text-[9px] font-black flex items-center justify-center border transition cursor-pointer ${
                                  isOccupied ? "bg-[#A5ADC6]/40 border-transparent text-white cursor-not-allowed" :
                                  isSelected ? "bg-[#3A36DB] border-[#3A36DB] text-white" : "bg-white border-gray-100 text-gray-500"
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

              <div className="flex justify-center items-center gap-6 mt-4 text-[10px] font-bold text-gray-400 pt-3 border-t border-gray-50">
                <div className="flex items-center gap-1"><span className="w-3 h-3 rounded border bg-white"></span>Available</div>
                <div className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[#A5ADC6]/40"></span>Occupied</div>
                <div className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[#3A36DB]"></span>Selected</div>
              </div>
            </div>
          )}

        </div>

        {/* Dynamic Navigation Action Bottom Buttons */}
        <div className="mt-8">
          {currentStep === "theatre" && (
            <button
              disabled={!selectedTheatre}
              onClick={() => setCurrentStep("schedule")} 
              className={`w-full py-3.5 rounded-xl font-bold text-sm text-white cursor-pointer ${
                !selectedTheatre ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-[#3A36DB] hover:bg-[#2b27b8]"
              }`}
            >
              Get Tickets
            </button>
          )}

          {currentStep === "schedule" && (
            <button
              disabled={!selectedTime}
              onClick={() => setCurrentStep("seats")} // 👈 Yeh line screen par hi seat layout load kar degi!
              className={`w-full py-3.5 rounded-xl font-bold text-sm text-white cursor-pointer ${
                !selectedTime ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-[#3A36DB] hover:bg-[#2b27b8]"
              }`}
            >
              Proceed to Seat Selection
            </button>
          )}

          {currentStep === "seats" && (
            <button
              disabled={selectedSeats.length === 0}
              onClick={() => navigate(`/booking-summary/${id}`, {
                state: { selectedSeats, totalTicketCost, time: selectedTime, theatre: selectedTheatre.name, format: selectedFormat, date: `${selectedDateObj.day}, ${selectedDateObj.fullMonth} ${selectedDateObj.date}` }
              })}
              className={`w-full py-3.5 rounded-xl font-bold text-sm text-white cursor-pointer ${
                selectedSeats.length === 0 ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-[#3A36DB] hover:bg-[#2b27b8]"
              }`}
            >
              View Booking Summary
            </button>
          )}
        </div>

      </div>

      {/* RIGHT PANEL (Desktop Only Artwork Viewport) */}
      <div className="hidden md:block w-[35%] h-screen relative overflow-hidden sticky top-0 shrink-0">
        <img src={`https://image.tmdb.org/t/p/original${movie?.backdrop_path || movie?.poster_path}`} alt="Backdrop" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
        <div className="absolute bottom-12 left-10 right-10 text-white z-10">
          <h2 className="text-3xl font-black uppercase tracking-wide">{movie?.title || "Backrooms"}</h2>
          <p className="text-sm text-gray-300 mt-2 line-clamp-3 opacity-95">{movie?.overview}</p>
        </div>
      </div>

    </div>
  );
};

export default SelectTheatre;