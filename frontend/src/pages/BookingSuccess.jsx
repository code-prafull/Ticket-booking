import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const BookingSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Route state se dynamic data handle kiya, agar data nahi milega toh backup toggle hoga
  const { bookingId, movieTitle, seats, theatre, time, date, amount, backdropPath } = location.state || {
    bookingId: "TXN-" + Math.floor(Math.random() * 9000000 + 100000),
    movieTitle: "Meg 2: The Trench",
    seats: ["H10", "H11"],
    theatre: "The Grandview",
    time: "10:00 AM",
    date: "Friday, October 10",
    amount: "580",
    backdropPath: "" 
  };

  const [txnDate, setTxnDate] = useState("");

  useEffect(() => {
    const now = new Date();
    const formatted = now.toLocaleDateString("en-US") + " " + now.toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit' });
    setTxnDate(formatted);
  }, []);

  // Secure QR Code API Generator link string
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Booking:${bookingId}|Seats:${seats.join(",")}`;

  return (
    <div className="min-h-screen bg-[#FAFBFD] font-sans text-gray-900 flex flex-col md:flex-row relative select-none pb-16 md:pb-0">
      
      {/* LEFT PANEL: Ticket Container */}
      <div className="w-full md:w-[60%] p-5 md:p-10 overflow-y-auto max-h-screen flex flex-col justify-between items-center bg-white shadow-sm">
        
        <div className="w-full max-w-md">
          {/* Top Close Action */}
          <div className="flex justify-end w-full pb-4">
            <button 
              onClick={() => navigate("/")} 
              className="text-sm font-bold text-gray-400 hover:text-gray-600 transition cursor-pointer"
            >
              Close
            </button>
          </div>

          {/* Status Icon */}
          <div className="flex flex-col items-center justify-center mt-2">
            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-sm mb-2">
              ✓
            </div>
            <h2 className="text-base font-bold text-gray-800 tracking-tight">Payment Successful!</h2>
          </div>

          {/* FIGMA WHITE TICKET CARD */}
          <div className="w-full bg-white rounded-2xl border border-gray-100 shadow-md overflow-hidden mt-6">
            
            {/* Dynamic Movie Poster Banner */}
            <div className="h-44 w-full bg-gray-100 relative">
              <img 
                src={backdropPath ? `https://image.tmdb.org/t/p/w780${backdropPath}` : "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=800&q=80"} 
                alt={movieTitle} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Ticket Info Area */}
            <div className="p-5 space-y-4">
              <div>
                <h1 className="text-lg font-black text-gray-900 tracking-tight">{movieTitle}</h1>
              </div>

              {/* Specs Matrix Metadata */}
              <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 pt-1">
                <div>
                  <span className="text-[11px] font-bold text-gray-400 block uppercase tracking-wider">Theatre</span>
                  <p className="text-sm font-bold text-gray-800 truncate mt-0.5">{theatre}</p>
                  <p className="text-[11px] text-gray-400 font-medium mt-0.5">{date}</p>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-gray-400 block uppercase tracking-wider">Screen</span>
                  <p className="text-sm font-bold text-gray-800 mt-0.5">Screen 1 - 2D</p>
                  <p className="text-xs font-bold text-[#3A36DB] mt-0.5">{time}</p>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-gray-400 block uppercase tracking-wider">Seats</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {seats.map((seat) => (
                      <span key={seat} className="bg-gray-100 text-gray-700 font-black px-2 py-0.5 rounded text-xs">
                        {seat}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-gray-400 block uppercase tracking-wider">Amount Paid</span>
                  <p className="text-base font-black text-gray-900 mt-0.5">₹{amount}</p>
                </div>
              </div>

              {/* Bottom Row: Timestamp info & Real Look QR Code */}
              <div className="pt-4 border-t border-dashed border-gray-200 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Transaction Date</span>
                  <p className="text-[11px] font-semibold text-gray-400 mt-0.5 break-words">
                    {txnDate}
                  </p>
                </div>
                
                {/* Dynamic QR block matrix layout */}
                <div className="w-20 h-20 bg-white border border-gray-100 rounded-xl p-1 shrink-0 flex items-center justify-center">
                  <img src={qrCodeUrl} alt="Booking QR Code" className="w-full h-full object-contain" />
                </div>
              </div>

            </div>
          </div>

          <p className="text-xs text-center text-gray-400 font-medium mt-6 px-4 leading-relaxed">
            You may view all purchased tickets in the ticket page.
          </p>
        </div>
      </div>

      {/* RIGHT PANEL: Cinematic Side Banner */}
      <div className="hidden md:block w-[40%] h-screen relative overflow-hidden sticky top-0 shrink-0">
        <img 
          src={backdropPath ? `https://image.tmdb.org/t/p/original${backdropPath}` : "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&q=80"} 
          alt="Cinema Poster" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute bottom-12 left-10 text-white p-2">
          <span className="bg-emerald-500 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider">
            Order Confirmed
          </span>
          <h2 className="text-3xl font-black uppercase tracking-wide mt-3">{movieTitle}</h2>
          <p className="text-sm text-gray-300 mt-2 max-w-sm">Enjoy your premium movie experience.</p>
        </div>
      </div>

    </div>
  );
};

export default BookingSuccess;