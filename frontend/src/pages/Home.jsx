import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import MovieCard from "../components/MovieCard"; // 👈 Sahi path se import karo

const THEATRES_DATA = [
  {
    id: 1,
    name: "The Grandview",
    location: "Camp Aguinaldo, Quezon City",
    priceRange: "₹320 - ₹450",
    initials: "CINEMA",
  },
  {
    id: 2,
    name: "Play Loft",
    location: "Aurora Boulevard, Santa Mesa",
    priceRange: "₹300 - ₹430",
    initials: "PLAY LOFT",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [activeTab, setActiveTab] = useState("Now Showing");
  const [showAll, setShowAll] = useState(false); // View All toggle state

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const { data } = await API.get("/movies");
      if (data.success) {
        setMovies(data.movies);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans select-none text-gray-900 flex flex-col md:flex-row relative pb-16 md:pb-0">
      
      {/* 1. HERO/TRENDING PANEL */}
      <div className="w-full md:w-[35%] md:order-2 h-[280px] md:h-screen relative overflow-hidden md:sticky md:top-0 shrink-0">
        {movies.length > 0 ? (
          <>
            <img
              src={`https://image.tmdb.org/t/p/original${movies[0].backdrop_path}`}
              alt={movies[0].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            
            <div className="absolute top-4 right-4 bg-black/40 p-2 rounded-full cursor-pointer md:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <div className="absolute bottom-6 left-5 text-white">
              <h1 className="text-2xl md:text-5xl font-black leading-tight uppercase drop-shadow-md">
                {movies[0].title}
              </h1>
            </div>
          </>
        ) : (
          <div className="w-full h-full bg-gray-900 animate-pulse" />
        )}
      </div>

      {/* 2. MAIN CONTENT PANEL */}
      <div className="w-full md:w-[65%] md:order-1 p-5 md:p-10 flex flex-col justify-start overflow-y-auto">
        
        {/* Desktop Search Header */}
        <div className="hidden md:flex items-center justify-between mb-8">
          <h1 className="text-2xl font-black text-[#3A36DB]">CREATIVE SHOW</h1>
          <div className="flex items-center bg-gray-100 px-4 py-2 rounded-full w-72">
            <input type="text" placeholder="Search movies..." className="bg-transparent text-sm w-full outline-none" />
          </div>
        </div>

        {/* Tabs and View All Toggle */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-1 mt-2 md:mt-0">
          <div className="flex space-x-6 text-[14px] md:text-[16px] font-bold">
            <button
              onClick={() => { setActiveTab("Now Showing"); setShowAll(false); }}
              className={`pb-2 ${activeTab === "Now Showing" && !showAll ? "text-[#3A36DB] border-b-2 border-[#3A36DB]" : "text-gray-400"}`}
            >
              Now Showing
            </button>
            <button
              onClick={() => { setActiveTab("Coming Soon"); setShowAll(false); }}
              className={`pb-2 ${activeTab === "Coming Soon" ? "text-[#3A36DB] border-b-2 border-[#3A36DB]" : "text-gray-400"}`}
            >
              Coming Soon
            </button>
          </div>

          <button 
            onClick={() => setShowAll(!showAll)} 
            className="text-xs font-bold text-[#7A5CFA] hover:underline"
          >
            {showAll ? "Show Less" : "View All"}
          </button>
        </div>

        {/* CONDITION-1: Agar View All par click NAHI hua hai -> Figma horizontal tracker (Sirf 4 movies) */}
        {!showAll ? (
          <div className="flex gap-4 mt-5 overflow-x-auto pb-3 scrollbar-none snap-x unique-scroll-track">
            {movies.slice(0, 4).map((movie) => (
              <div
                key={movie.id}
                onClick={() => navigate(`/movie/${movie.id}`)}
                className="min-w-[140px] w-[140px] md:min-w-[160px] md:w-[160px] cursor-pointer group snap-start flex flex-col"
              >
                <div className="h-[200px] md:h-[230px] rounded-2xl overflow-hidden relative shadow-sm">
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                    ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "0.0"}
                  </div>
                </div>
                <h3 className="font-bold text-sm mt-2 text-gray-900 truncate leading-tight">{movie.title}</h3>
                <p className="text-[11px] text-gray-400 mt-0.5 truncate">{movie.release_date ? movie.release_date.split("-")[0] : "Action"}</p>
              </div>
            ))}
          </div>
        ) : (
          /* CONDITION-2: Jab View All click ho jaye -> Tumhara diya hua MovieCard grid layout mein render hoga */
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

        {/* Theatres Section */}
        <div className="flex items-center justify-between mt-8">
          <h2 className="text-base md:text-lg font-bold text-gray-900">Movie Theatres</h2>
          <button className="text-xs font-bold text-[#7A5CFA] hover:underline">View All</button>
        </div>

        <div className="flex flex-col gap-3 mt-4">
          {THEATRES_DATA.map((theatre) => (
            <div key={theatre.id} className="flex items-center p-3 rounded-xl border border-gray-100 bg-white">
              <div className="w-12 h-12 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center font-black text-[9px] text-gray-500 tracking-tighter shrink-0">
                {theatre.initials}
              </div>
              <div className="ml-4 flex-1 min-w-0">
                <h3 className="font-bold text-sm text-gray-900 truncate">{theatre.name}</h3>
                <p className="text-[11px] text-gray-400 flex items-center gap-0.5 truncate mt-0.5">📍 {theatre.location}</p>
                <p className="text-xs font-bold text-gray-700 mt-1">{theatre.priceRange}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-100 flex items-center justify-around text-gray-400 z-50 px-4">
        <button className="flex flex-col items-center text-[#3A36DB]">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </button>
        <button className="flex flex-col items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
          </svg>
        </button>
        <button className="flex flex-col items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
        <button className="flex flex-col items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </button>
      </div>

    </div>
  );
};

export default Home;