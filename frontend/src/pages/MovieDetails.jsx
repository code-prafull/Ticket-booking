import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api"; // Aapka custom axios instance path

const CAST_DATA = [
  {
    id: 1,
    name: "Jason Statham",
    role: "Jonas Taylor",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
  },
  {
    id: 2,
    name: "Jing Wu",
    role: "Jiuming Zhang",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
  },
  {
    id: 3,
    name: "Shuya Sophia",
    role: "Meiying",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
  },
];

const MovieDetails = () => {
  const { id } = useParams(); // URL se movie ki ID access karne ke liye
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedFormat, setSelectedFormat] = useState("2D");
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    fetchMovieDetails();
  }, [id]);

  const fetchMovieDetails = async () => {
    try {
      setLoading(true);
      // Back-end route match karein (jaise: /movies/:id ya /movie/:id)
      const { data } = await API.get(`/movies/${id}`);
      
      if (data.success) {
        setMovie(data.movie);
      }
    } catch (error) {
      console.log("Error fetching movie details:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center font-bold text-gray-500">
        Loading movie details...
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4">
        <p className="font-bold text-gray-500">Movie not found!</p>
        <button onClick={() => navigate("/")} className="bg-[#3A36DB] text-white px-4 py-2 rounded-xl text-sm font-bold">
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col md:flex-row relative select-none">
      
      {/* ========================================================
          LEFT PANEL: Movie Details Content Area
         ======================================================== */}
      <div className="w-full md:w-[60%] p-5 md:p-10 pb-28 md:pb-10 overflow-y-auto max-h-screen scrollbar-none flex flex-col justify-between">
        
        {/* Top Header Actions */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mt-2 md:mt-0">
          <button 
            onClick={() => navigate(-1)} // Close karne par back track karega
            className="text-sm font-bold text-gray-500 hover:text-black flex items-center gap-1 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            Close
          </button>
          
          <button 
            onClick={() => setIsLiked(!isLiked)} 
            className={`transition-transform active:scale-95 ${isLiked ? "text-red-500" : "text-gray-400 hover:text-gray-600"}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill={isLiked ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </button>
        </div>

        {/* Info Block */}
        <div className="mt-6 md:mt-8 space-y-6">
          
          {/* Title & Ratings Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-gray-900">
                {movie.title}
              </h1>
              {/* TMDB format me tags genres array ya backend custom field ke roop me ho sakte hain */}
              <p className="text-xs md:text-sm text-gray-400 mt-1">
                {movie.genres ? movie.genres.map(g => g.name).join(", ") : "Action, Sci-fi, Horror"}
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold text-[#3A36DB] border border-[#3A36DB] px-2 py-0.5 rounded-sm uppercase">
                {movie.adult ? "A" : "PG-13"}
              </span>
              <div className="flex items-center text-sm font-bold text-gray-800">
                <span className="text-yellow-500 text-lg mr-1">★</span> 
                {movie.vote_average ? movie.vote_average.toFixed(1) : "0.0"}
              </div>
            </div>
          </div>

          {/* Synopsis Description */}
          <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
            {movie.overview || "No description available for this movie."}
          </p>

          {/* Formats Selection */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Format Available</h3>
            <div className="flex gap-3">
              {["2D", "3D"].map((format) => (
                <button
                  key={format}
                  onClick={() => setSelectedFormat(format)}
                  className={`w-12 h-9 text-xs font-bold border rounded-lg transition-all ${
                    selectedFormat === format 
                      ? "border-[#3A36DB] text-[#3A36DB] bg-[#3A36DB]/5 shadow-xs" 
                      : "border-gray-200 text-gray-400 hover:border-gray-400"
                  }`}
                >
                  {format}
                </button>
              ))}
            </div>
          </div>

          {/* Release Date Block */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1.5">Release Date</h3>
            <p className="text-sm font-medium text-gray-500">
              {movie.release_date || "Coming Soon"}
            </p>
          </div>

          {/* Cast Members Profiles Grid */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Cast</h3>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
              {CAST_DATA.map((cast) => (
                <div key={cast.id} className="flex items-center gap-3 min-w-[150px] bg-[#FAFBFD] border border-gray-50 p-2 rounded-xl shrink-0">
                  <img src={cast.img} alt={cast.name} className="w-11 h-11 rounded-lg object-cover shadow-xs" />
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-gray-900 truncate leading-tight">{cast.name}</h4>
                    <p className="text-[10px] text-gray-400 truncate mt-0.5">{cast.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Get Tickets Call-to-action Action Button */}
        {/* Get Tickets Call-to-action Action Button */}
<div className="mt-8 md:mt-10">
  <button 
    onClick={() => navigate(`/select-theatre/${movie.id}`)} // 👈 Yeh line tap karte hi naye theatre page par bhej degi
    className="w-full bg-[#3A36DB] hover:bg-[#2b27b8] text-white py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-md transition-colors"
  >
    Get Tickets
  </button>
</div>

      </div>

      {/* ========================================================
          RIGHT PANEL: Immersive Giant Backdrop/Artwork Banner
         ======================================================== */}
      <div className="w-full md:w-[40%] h-[240px] md:h-screen relative overflow-hidden order-first md:order-last">
        <img 
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path || movie.poster_path}`} 
          alt={movie.title} 
          className="w-full h-full object-cover"
        />
        {/* Cinematic shade gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent md:bg-gradient-to-r md:from-white md:via-transparent"></div>
        
        {/* Floating Play Action Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="w-14 h-14 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg border border-white/30">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6 ml-1">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>

    </div>
  );
};

export default MovieDetails;