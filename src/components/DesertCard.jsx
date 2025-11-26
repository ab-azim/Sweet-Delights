import React from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";

const DesertCard = ({ removeFromCart, addToCart, item, cart }) => {
  const cartItem = cart.find((i) => i.id === item.id);
  const quantity = cartItem ? cartItem.quantity : 0;
  return (
    <div className="border-2 border-primary/20 hover:scale-105 rounded-2xl cursor-pointer flex flex-col rounded-xi overflow-hidden shadow-2xl transition duration-300">
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <p className="text-xs uppercase tracking-wide text-pink-400 font-semibold">
          {item.category}
        </p>
        <h3 className="text-lg font-bold text-gray-400 mt-2">{item.name}</h3>
        <p className="text-xl font-bold text-pink-400 mt-2">BDT {item.price}</p>
      </div>
      <div className="px-4 pb-4 mt-auto">
        {quantity === 0 ? (
          <button
            onClick={() => addToCart(item)}
            className="bg-primary rounded-full py-2 px-5 w-full text-dark flex items-center justify-center shadow-md cursor-pointer font-bold"
          >
            <MdOutlineShoppingCart className="font-bold text-dark mr-1" />
            Add to cart
          </button>
        ) : (
          <div className="flex items-center gap-4 justify-center">
            <button
              onClick={() => removeFromCart(item.id)}
              className="w-8 h-8 flex items-center justify-center bg-white rounded-full text-gray-600 hover:bg-gray-300 cursor-pointer"
            >
              <FaMinus className="text-xs" />
            </button>
            <span className="text-primary">{quantity}</span>
            <button
              onClick={() => addToCart(item)}
              className="w-8 h-8 flex items-center justify-center bg-pink-200 text-pink-600 rounded-full text-gray-600 hover:bg-pink-300 cursor-pointer"
            >
              <FaPlus className="text-xs" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DesertCard;
