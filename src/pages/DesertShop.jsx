/* eslint-disable no-unused-vars */
import { useState } from "react";
import Header from "../components/Header";
import { desertData } from "../assets/assets";
import DesertCard from "../components/DesertCard";
import CartSidebar from "../components/CartSidebar";
import OrderModal from "../components/OrderModal";
import Pagination from "../components/Pagination";
import Footer from "../components/Footer";

const DesertShop = () => {
  const [desserts, setDesserts] = useState(desertData);
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  // cal

  const totalPages = Math.ceil(desserts.length / itemsPerPage);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentDessert = desserts.slice(indexOfFirstItem, indexOfLastItem);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const addToCart = (item) => {
    const existingItem = cart.find((i) => i.id === item.id);
    if (existingItem) {
      setCart(
        cart.map((o) =>
          o.id === item.id ? { ...o, quantity: o.quantity + 1 } : o
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };
  const removeFromCart = (id) => {
    const existingItem = cart.find((i) => i.id === id);

    if (existingItem.quantity === 1) {
      setCart(cart.filter((o) => o.id != id));
    } else {
      setCart(
        cart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
      );
    }
  };

  const confirmOrder = () => {
    setShowModal(true);
  };
  const closeModal = () => {
    setShowModal(false);
    setCart([]);
  };
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };
  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };
  return (
    <div className="flex flex-col min-h-screen">
      {/* {Header} */}
      <Header
        cartCount={cart.reduce((total, item) => total + item.quantity, 0)}
      />
      {/* Main Page */}
      <div className=" flex-grow px-4 sm:px-6 lg:px-8 mt-16 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-center text-pink-500 mb-2">
            Sweet Delights
          </h1>
          <p className="text-center text-pink-400 mb-8">
            Indulge in our delicious desserts
          </p>
          <div className="flex flex-col lg:flex-row gap-8">
            {/* 1 */}
            <div className="w-full lg:w-7/12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:grid-cols-3">
                {currentDessert.map((item) => (
                  <DesertCard
                    key={item.id}
                    item={item}
                    addToCart={addToCart}
                    removeFromCart={removeFromCart}
                    cart={cart}
                  />
                ))}
              </div>
              {/* Pagination */}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                prevPage={prevPage}
                nextPage={nextPage}
              />
            </div>
            {/* 2 */}
            <CartSidebar
              cart={cart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              totalPrice={totalPrice}
              confirmOrder={confirmOrder}
            />
          </div>
        </div>
        {/* Order */}
        {showModal && <OrderModal closeModal={closeModal} />}
      </div>
      <Footer />
    </div>
  );
};

export default DesertShop;
