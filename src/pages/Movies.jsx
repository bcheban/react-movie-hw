import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchMovies } from "../services/api";

const Movies = () => {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const navigate = useNavigate(); // declaring the navigate hook for further navigation

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    try {
      const results = await searchMovies(query);
      setSearchResults(results.slice(0, 20)); //getting only first 20 films 
    } catch (error) {
      console.error("Error searching movies:", error);
    }
  };

  const handleClick = (movieId) => {
    navigate(`/movies/${movieId}`); // redirecting user to the selected movie's details
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <form onSubmit={handleSearch} className="mb-6 flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movie..."
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Search
        </button>
      </form>

      {searchResults.length > 0 ? (
        <ul className="space-y-3 list-disc pl-5">
          {searchResults.map((movie) => (
            <li key={movie.id} className="text-lg text-gray-700">
              <button
                onClick={() => handleClick(movie.id)}
                className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200 text-left w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              >
                {movie.title}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">Enter a movie title to search</p>
      )}
    </div>
  );
};

export default Movies;
