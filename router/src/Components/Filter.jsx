function Filter({ setSearchTitle, setSearchRating }) {
  return (
    <div className="flex gap-4 justify-center my-4">
      <input
        placeholder="Search title"
        className="border p-2 rounded"
        onChange={(e) => setSearchTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Min rating"
        className="border p-2 rounded w-32"
        onChange={(e) => setSearchRating(e.target.value)}
      />
    </div>
  );
}

export default Filter;