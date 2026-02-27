import React from "react";

const MovieList = () => {
  const movies = ["Inception", "Interstellar", "Avatar"];

  return (
    <ul className="list-disc ml-6">
      {movies.map((movie, index) => (
        <li key={index} className="mb-1">
          {movie}
        </li>
      ))}
    </ul>
  );
};

export default MovieList;
