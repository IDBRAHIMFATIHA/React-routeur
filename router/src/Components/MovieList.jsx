import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  return (
    <div className="flex flex-wrap gap-6 justify-center mt-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;