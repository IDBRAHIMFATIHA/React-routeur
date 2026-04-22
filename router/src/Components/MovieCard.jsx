import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="bg-white shadow-lg rounded-xl w-64 overflow-hidden cursor-pointer hover:scale-105 transition"
    >
      <img
        src={movie.posterURL}
        className="h-40 w-full object-cover"
      />

      <div className="p-3">
        <h3 className="font-bold">{movie.title}</h3>
        <p className="text-gray-600">⭐ {movie.rating}</p>
      </div>
    </div>
  );
}

export default MovieCard;