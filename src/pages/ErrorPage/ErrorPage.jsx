import React from "react";
import { Link } from "react-router-dom";
import { HomeIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import SearchBar from "../Home/SearchBar";

const ErrorPage = ({ onSearch }) => {
  return (
    <div className="min-h-screen bg-[#2e261d]/5 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <div className="bg-white rounded-xl shadow-md p-8">
          <h1 className="text-5xl font-extrabold text-[#1e498c] mb-4">404</h1>
          <h2 className="text-3xl font-bold text-[#2e261d] mb-6">
            Page Not Found
          </h2>
          <p className="text-base text-[#2e261d]/80 mb-8 max-w-md mx-auto">
            Oops! The page you're looking for doesn't exist. Try searching for a
            property or return to the homepage.
          </p>
          <div className="max-w-md mx-auto mb-6">
            <SearchBar onSearch={onSearch} />
          </div>
          <Link to="/">
            <button className="bg-[#1e498c] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#c99133] transition-colors flex items-center gap-2 mx-auto">
              <HomeIcon className="h-5 w-5" />
              Back to Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
