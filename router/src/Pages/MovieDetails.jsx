import { useParams, useNavigate } from "react-router-dom";

function MovieDetails({ movies }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) return <p>Movie not found</p>;

  return (
    <div className="p-6">
      <button
        onClick={() => navigate("/")}
        className="mb-4 bg-gray-300 px-3 py-1 rounded"
      >
        ⬅ Back
      </button>

      <h1 className="text-3xl font-bold">{movie.title}</h1>
      <p className="mt-2">{movie.description}</p>

      <div className="mt-4">
        <iframe
          width="560"
          height="315"
          src={movie.trailer}
          title="Trailer"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default MovieDetails;