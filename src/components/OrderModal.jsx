import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const OrderModal = ({ closeModal }) => {
  return (
    <div className="fixed inset-0 bg-black/80 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 text-center">
        <div className="w-18 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FaCheckCircle className="text-green-500 text-2xl" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Order Confirm !
        </h2>
        <p className="text-gray-600 mb-6">
          Your order has been successfully placed. Thank you for your purchase
        </p>
        <button
          onClick={closeModal}
          className="bg-pink-500 text-white  px-6 py-2 font-semibold hover:bg-pink-600 transition duration-300 cursor-pointer rounded-2xl"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderModal;
