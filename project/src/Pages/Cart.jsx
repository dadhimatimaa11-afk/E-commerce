import React, { useState } from "react";
import RecommendedProducts from "../component/RecommendedProducts";

function Cart({ cartItems, setCartItems, addToCart }) {
  const [showLoginModal, setShowLoginModal] = useState(false);

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, amount) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-pink-700 mb-6">🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {cartItems.map((item) => (
            <li key={item.id} className="py-4 flex justify-between items-center">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">₹{item.price}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="bg-red-500 text-white px-2 rounded"
                >
                  -
                </button>
                <span className="font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="bg-green-500 text-white px-2 rounded"
                >
                  +
                </button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  🗑
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 text-lg font-semibold">
        Cart Total: ₹{total}
      </div>

      <div className="mt-4 flex gap-3">
        <button
          onClick={() => setShowLoginModal(true)} 
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Proceed to Checkout
        </button>
      </div>

      {/* ✅ Recommended products section */}
      <RecommendedProducts 
        addToCart={addToCart} 
        cartItems={cartItems} 
        setCartItems={setCartItems} 
      />

      {/* ✅ AyurCentral-style Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-100 bg-opacity-80">
          <div className="bg-white rounded-lg shadow-lg p-6 w-96 border border-gray-300">
            <h2 className="text-lg font-bold text-pink-700 mb-4">Login to your account</h2>
            
            <label className="block text-sm mb-2">Enter 10 digit mobile number</label>
            <div className="flex items-center border rounded px-2 py-1 mb-4">
              <span className="text-gray-600 mr-2">+91</span>
              <input
                type="text"
                maxLength="10"
                className="flex-1 outline-none"
                placeholder="Mobile number"
              />
            </div>

            <button className="bg-pink-600 text-white px-4 py-2 rounded w-full hover:bg-pink-700">
              Send verification code
            </button>

            <p className="text-xs text-gray-500 mt-3">
              By continuing, you agree to our{" "}
              <span className="text-pink-600">Terms & Conditions</span> and{" "}
              <span className="text-pink-600">Privacy Policy</span>.
            </p>

            <button
              onClick={() => setShowLoginModal(false)}
              className="mt-4 bg-red-500 text-white px-3 py-1 rounded w-full hover:bg-red-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
