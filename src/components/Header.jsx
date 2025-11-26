import React from "react";
import { MdOutlineShoppingCart } from "react-icons/md";

const Header = ({ cartCount }) => {
  return (
    <div className="fixed w-full top-0 z-50 backdrop-blur-3xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <div>
            <span className="uppercase text-pink-500 text-2xl font-bold">
              Sweet Delights
            </span>
            <div className="w-4 h-4 rounded-full bg-primary"></div>
          </div>
          <div className="relative cursor-pointer">
            <MdOutlineShoppingCart className="text-white text-2xl cursor-pointer" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 text-pink-500 bg-white h-5 w-5 rounded-full cursor-pointer flex items-center justify-center text-xs font-bold ">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
