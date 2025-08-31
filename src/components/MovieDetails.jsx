import { useEffect, useState, Suspense } from "react";
import { useParams, Link, Outlet, useNavigate } from "react-router-dom";
import { getMovieDetails } from "../services/api";

const MovieDetails = () => {
  const { movieId } = useParams(); // declaring useParams hook here for further manipulations with parameters
  const navigate = useNavigate(); // declaring the navigate hook for further manipulations with navigation
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const data = await getMovieDetails(movieId); // using api's function here and assigning it to data variable
        setMovie(data);
      } catch (error) {
        console.error("Error loading movie details:", error);
      }
    };
    fetchMovie(); // fetching movies when the other part of useEffect is done
  }, [movieId]); // rendering it only when movie's id changes

  if (!movie) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>; // making loading text while waiting when api's request is done
  }

  const releaseYear = movie.release_date ? movie.release_date.split("-")[0] : "N/A"; //splitting the full date by "-" and getting only year to display
  const userScore = movie.vote_average ? Math.round(movie.vote_average * 10) : "N/A"; // calculating the avarage score from users about the movie to display

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)} // using this function here for redirecting user to the last page he was
        className="mb-4 text-blue-600 hover:underline"
      >
        ← Back
      </button>

      <div className="flex flex-col lg:flex-row justify-between items-start gap-8 max-w-6xl mx-auto">
        <div className="lg:w-1/3 w-full flex-shrink-0">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full rounded-lg shadow-lg object-cover"
          />
        </div>

        <div className="lg:w-2/3 w-full flex-shrink-0 bg-white rounded-lg shadow-lg p-6 flex flex-col gap-4">
          <h1 className="text-3xl font-bold">
            {movie.title} ({releaseYear})
          </h1>
          <p className="text-yellow-500 font-semibold">User Score: {userScore}%</p>
          <p className="text-gray-700">{movie.overview}</p>
          <p className="text-gray-600">
            <span className="font-semibold">Genres:</span> {movie.genres.map(g => g.name).join(", ")}
          </p> 
          <div className="flex gap-4 border-b border-gray-300 pb-2">
            <Link
              to={`cast`}
              className="text-blue-600 hover:underline font-semibold"
            >
              Cast
            </Link>
            <Link
              to={`reviews`}
              className="text-blue-600 hover:underline font-semibold"
            >
              Reviews
            </Link>
          </div>

          <Suspense fallback={<p>Loading tab...</p>}>
            <Outlet />
          </Suspense> 
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
