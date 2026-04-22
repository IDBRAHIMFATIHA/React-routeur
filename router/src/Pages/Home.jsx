import MovieList from "../components/MovieList";
import Filter from "../components/Filter";
import AddMovie from "../components/AddMovie";

function Home(props) {
  const filteredMovies = props.movies.filter(
    (m) =>
      m.title.toLowerCase().includes(props.searchTitle.toLowerCase()) &&
      m.rating >= props.searchRating
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center">🎬 Movie App</h1>

      <Filter
        setSearchTitle={props.setSearchTitle}
        setSearchRating={props.setSearchRating}
      />

      <AddMovie
        setNewMovie={props.setNewMovie}
        addMovie={props.addMovie}
      />

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default Home;