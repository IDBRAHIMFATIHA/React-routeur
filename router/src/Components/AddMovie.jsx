function AddMovie({ setNewMovie, addMovie }) {
  return (
    <div className="bg-gray-100 p-4 rounded-xl max-w-xl mx-auto mt-6">
      <h2 className="font-bold mb-3">➕ Add Movie</h2>

      <div className="flex flex-col gap-2">
        <input
          placeholder="Title"
          className="p-2 border rounded"
          onChange={(e) =>
            setNewMovie((m) => ({ ...m, title: e.target.value }))
          }
        />

        <input
          placeholder="Description"
          className="p-2 border rounded"
          onChange={(e) =>
            setNewMovie((m) => ({ ...m, description: e.target.value }))
          }
        />

        <input
          placeholder="Poster URL"
          className="p-2 border rounded"
          onChange={(e) =>
            setNewMovie((m) => ({ ...m, posterURL: e.target.value }))
          }
        />

        <input
          type="number"
          placeholder="Rating"
          className="p-2 border rounded"
          onChange={(e) =>
            setNewMovie((m) => ({ ...m, rating: Number(e.target.value) }))
          }
        />

        <input
          placeholder="Trailer URL"
          className="p-2 border rounded"
          onChange={(e) =>
            setNewMovie((m) => ({ ...m, trailer: e.target.value }))
          }
        />

        <button
          onClick={addMovie}
          className="bg-blue-600 text-white p-2 rounded"
        >
          Add Movie
        </button>
      </div>
    </div>
  );
}

export default AddMovie;