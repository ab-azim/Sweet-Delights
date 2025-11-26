import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Pagination = ({ totalPages, currentPage, nextPage, prevPage }) => {
  return (
    <div className="flex justify-center mt-8">
      <div className="flex items-center space-x-4">
        <button
          disabled={currentPage === 1}
          onClick={prevPage}
          className={`p-2 rounded-full cursor-pointer ${
            currentPage === 1
              ? "bg-gray-200 text-gray-400"
              : "bg-pink-200 text-pink-700 hover:bg-pink-300"
          }`}
        >
          <FaChevronLeft />
        </button>
        <span className="text-lg font-medium text-pink-500">
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={nextPage}
          className={`p-2 rounded-full cursor-pointer ${
            currentPage === totalPages
              ? "bg-gray-200 text-gray-400"
              : "bg-pink-200 text-pink-700 hover:bg-pink-300"
          }`}
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
