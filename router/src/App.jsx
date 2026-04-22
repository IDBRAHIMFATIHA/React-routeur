import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description: "Dreams within dreams",
      posterURL: "https://picsum.photos/200/300",
      rating: 5,
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
  ]);

  const [searchTitle, setSearchTitle] = useState("");
  const [searchRating, setSearchRating] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
    trailer: "",
  });

  const addMovie = () => {
    setMovies([...movies, { ...newMovie, id: Date.now() }]);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              movies={movies}
              setMovies={setMovies}
              searchTitle={searchTitle}
              setSearchTitle={setSearchTitle}
              searchRating={searchRating}
              setSearchRating={setSearchRating}
              newMovie={newMovie}
              setNewMovie={setNewMovie}
              addMovie={addMovie}
            />
          }
        />

        <Route
          path="/movie/:id"
          element={<MovieDetails movies={movies} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;