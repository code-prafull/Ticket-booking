import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 duration-300 flex flex-col justify-between h-full text-white">
      
      <div className="h-80 w-full overflow-hidden bg-zinc-800">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold truncate text-white">
            {movie.title}
          </h2>

          {/* Safe check taaki app crash na ho */}
          <p className="text-yellow-400 mt-2 text-sm flex items-center gap-1">
            ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "0.0"}
          </p>

          <p className="text-gray-400 text-xs mt-1">
            {movie.release_date || "N/A"}
          </p>
        </div>

        <Link
          to={`/movie/${movie.id}`}
          className="block mt-4 text-center bg-red-600 py-2 rounded font-bold hover:bg-red-700 transition duration-200 text-white"
        >
          View Details
        </Link>
      </div>

    </div>
  );
};

export default MovieCard;