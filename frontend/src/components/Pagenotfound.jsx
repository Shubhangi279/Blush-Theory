import React from "react";
import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div className="min-h-screen bg-pink-50 text-center p-10">

      <h1 className="text-5xl font-bold text-pink-600">
        Oops! 404
      </h1>

      <img
        src="https://placehold.co/600x300/FCE7F3/BE185D?text=Page+Not+Found"
        alt="Page Not Found"
        className="mx-auto my-6 rounded-lg max-w-full"
      />

      <h2 className="text-2xl font-bold">
        Page Not Found!
      </h2>

      <p className="mt-3">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="inline-block bg-pink-600 text-white px-6 py-3 rounded-lg mt-5"
      >
        Go Home
      </Link>

    </div>
  );
}

export default PageNotFound;