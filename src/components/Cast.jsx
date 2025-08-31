import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieCredits } from "../services/api";

const Cast = () => {
  const { movieId } = useParams(); // declaring useParams hook here for the further manipulations with parameters
  const [cast, setCast] = useState([]); 

  useEffect(() => {
    const fetchCast = async () => {
      try {
        const data = await getMovieCredits(movieId); // using api's function here and assigning it to data variable
        setCast(data.slice(0, 10)); // fetching only first 10 actors
      } catch (error) {
        console.error("Error loading cast:", error);
      }
    };
    fetchCast(); // fetching movies when the other part of useEffect is done
  }, [movieId]); // rendering it only when movie's id changes

  if (cast.length === 0) {
    return <p>No cast available.</p>;
  }

  return (
    <ul className="space-y-4">
      {cast.map((actor) => (
        <li key={actor.cast_id} className="flex items-center gap-4">
          <img
            src={
              actor.profile_path
                ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                : "https://via.placeholder.com/80x120?text=No+Photo"
            }
            alt={actor.name}
            className="w-20 h-28 object-cover rounded"
          />
          <div>
            <p className="font-semibold">{actor.name}</p>
            <p className="text-gray-600">Role: {actor.character ? actor.character : "Unknown"}</p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Cast;
