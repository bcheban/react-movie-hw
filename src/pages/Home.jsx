import { useEffect, useState } from "react";
import { getTrendingMovies } from "../services/api";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate(); // declaring the navigate hook for further manipulations with navigation

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getTrendingMovies(); // assigning api's function to data's variable
        setMovies(data.slice(0, 20)); // getting only 20 first films
      } catch (error) {
        console.error("Error fetching trending movies:", error);
      }
    };
    fetchMovies(); // summoning the function for rendering trending movies when the logic is done
  }, []);

  const handleClick = (movieId) => {
    navigate(`/movies/${movieId}`);
  }; // redirecting user to the selected movie's details

  return (
    <div className="container mx-auto px-4 py-8 bg-white shadow-lg rounded-lg mt-8">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center border-b-2 pb-4 border-gray-200">
        Trending Today
      </h1>
      <ul className="space-y-3 list-disc pl-5">
        {movies.map((movie) => (
          <li key={movie.id} className="text-lg text-gray-700">
            <button
              onClick={() => handleClick(movie.id)}
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200 text-left w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              {movie.title}
            </button>
          </li> // rendering the movie's title here through map method
        ))}
      </ul>
    </div>
  );
};

export default Home;