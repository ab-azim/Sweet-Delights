import React from "react";
import { MdOutlineShoppingCart } from "react-icons/md";
import CartItem from "./CartItem";
import { FaCheckCircle } from "react-icons/fa";

const CartSidebar = ({
  removeFromCart,
  addToCart,
  cart,
  totalPrice,
  confirmOrder,
}) => {
  return (
    <div className="w-full lg:w-5/12 bg-dark border-2 border-primary/20 rounded-lg shadow-3xl p-6 h-fit sticky top-24">
      <h2 className="text-2xl font-bold text-pink-500 mb-6 flex items-center">
        <MdOutlineShoppingCart className="mr-2" />
        Your Cart
        <span className="ml-2 bg-pink-100 text-pink-500 text-sm font-semibold px-2 py-1 rounded-full">
          {cart.reduce((total, item) => total + item.quantity, 0)}
        </span>
      </h2>
      {cart.length === 0 ? (
        <div className="text-center py-10">
          <MdOutlineShoppingCart className="text-primary mx-auto text-4xl mb-4" />
          <p className="text-gray-200">Your cart is empty</p>
          <p className="text-sm text-gray-200 mt-2">
            Add some delicious desserts!
          </p>
        </div>
      ) : (
        <div>
          <div>
            {cart.map((item) => (
              <CartItem
                item={item}
                removeFromCart={removeFromCart}
                addToCart={addToCart}
              />
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-primary/80 ">
            <div className="flex items-center justify-between text-lg font-semibold mb-2">
              <span className="text-pink-500 ">Total :</span>
              <span className="text-pink-500">BDT {totalPrice.toFixed(2)}</span>
            </div>
            <button
              onClick={confirmOrder}
              className="w-full mt-4 bg-pink-500 text-white py-2.5 rounded-lg font-semibold cursor-pointer hover:bg-pink-800 transition duration-300 flex items-center justify-center"
            >
              <FaCheckCircle className="mr-2" />
              Confirm Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartSidebar;
