import React from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
const CartItem = ({ addToCart, removeFromCart, item }) => {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-300 ">
      <div className="flex items-center">
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 object-cover rounded"
        />
        <div className="ml-4">
          <h4 className="font-semibold text-primary">{item.name}</h4>
          <p className="text-pink-500 font-bold mt-1">BDT {item.price}</p>
        </div>
      </div>
      <div className="flex items-center gap-4 justify-center">
        <button
          onClick={() => removeFromCart(item.id)}
          className="w-8 h-8 flex items-center justify-center bg-white rounded-full text-gray-600 hover:bg-gray-300 cursor-pointer"
        >
          <FaMinus className="text-xs" />
        </button>
        <span className="text-primary">{item.quantity}</span>
        <button
          onClick={() => addToCart(item)}
          className="w-8 h-8 flex items-center justify-center bg-pink-200 text-pink-600 rounded-full text-gray-600 hover:bg-pink-300 cursor-pointer"
        >
          <FaPlus className="text-xs" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
