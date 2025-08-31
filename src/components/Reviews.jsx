import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieReviews } from "../services/api";

const Reviews = () => {
  const { movieId } = useParams(); // declaring useParams hook here for further manipulations with parameters
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const data = await getMovieReviews(movieId); // using api's function here and assigning it to data variable
        setReviews(data);
      } catch (error) {
        console.error("Error loading reviews:", error);
      }
    };
    fetchReviews(); // fetching reviews when the other part of useEffect is done
  }, [movieId]); // rendering it only when movie's id changes

  if (reviews.length === 0) {
    return <p>No reviews yet.</p>;
  }

  return (
    <ul className="space-y-4">
      {reviews.map((review) => (
        <li key={review.id} className="border-b border-gray-200 pb-4">
          <p className="font-semibold">{review.author}</p>
          <p className="text-gray-700 mt-1">{review.content}</p>
        </li>
      ))}
    </ul> // rendering the review here which contains author and the main content of it
  );
};

export default Reviews;
