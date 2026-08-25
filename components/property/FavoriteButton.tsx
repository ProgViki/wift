"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [favorite, setFavorite] = useState(false);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setFavorite((current) => !current);
      }}
      aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
      className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow transition ${
        favorite
          ? "bg-emerald-500 text-white"
          : "bg-white text-gray-900"
      }`}
    >
      {favorite ? "♥" : "♡"}
    </button>
  );
}