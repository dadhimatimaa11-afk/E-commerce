import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import "./App.css";

import Header from "./component/Header";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Products from "./Pages/Products";
import Ayurvedic from "./Pages/Ayurvedic";
import BrandSelector from "./component/BrandSelector";
import BrandPage from "./Pages/BrandPage";
import OfferManager from "./OfferManager";
import ProductDetail from "./Pages/ProductDetail";
import Cart from "./Pages/Cart";  
import RecommendedProducts from "./component/RecommendedProducts";
import SearchBar from "./Pages/SearchBar";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const addToCart = (product) => {
    const existing = cartItems.find(item => item.id === product.id);
    if (existing) {
      setCartItems(
        cartItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    setShowPopup(true);
  };

  return (
    <BrowserRouter>
      <Header />

      {/* ✅ Search bar added below header */}
      <div className="flex justify-center my-4">
        <SearchBar />
      </div>

      <Routes>
        <Route
          path="/"
          element={
            <Home
              addToCart={addToCart}
              cart={cartItems}
              setCart={setCartItems}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/products"
          element={
            <Products
              addToCart={addToCart}
              cart={cartItems}
              setCart={setCartItems}
            />
          }
        />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/category/ayurvedic" element={<Ayurvedic />} />
        <Route path="/brands" element={<BrandSelector />} />
        <Route path="/brands/:brand" element={<BrandPage />} />
        <Route path="/offers" element={<OfferManager />} />
        <Route
          path="/cart"
          element={<Cart cartItems={cartItems} setCartItems={setCartItems} addToCart={addToCart} />}
        />         
        <Route
          path="/recommended"
          element={
            <RecommendedProducts 
              addToCart={addToCart}  
              cartItems={cartItems}
              setCartItems={setCartItems} 
            />
          }
        />
      </Routes>

      {/* ✅ Popup box */}
      {showPopup && cartItems.length > 0 && (
        <div className="fixed bottom-4 right-4 bg-green-100 border border-green-400 text-green-800 px-4 py-3 rounded shadow-lg w-64">
          <h4 className="font-semibold mb-2">🛒 Item Added</h4>
          <ul className="text-sm space-y-1">
            {cartItems.map((item) => (
              <li key={item.id}>
                {item.name} — {item.quantity}
              </li>
            ))}
          </ul>
          <div className="flex gap-2 mt-3">
            <button className="bg-green-600 text-white px-2 py-1 rounded">
              <Link to="/cart">Cart</Link>
            </button>
            <button 
              onClick={() => setShowPreview(true)}
              className="bg-gray-200 text-black px-2 py-1 rounded"
            >
              Preview
            </button>
            <button
              onClick={() => setShowPopup(false)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ✅ Preview box */}
      {showPreview && (
        <div className="fixed bottom-24 right-4 bg-white border border-gray-300 shadow-lg rounded-lg w-96 p-4 max-h-96 overflow-y-auto">
          <h4 className="font-semibold text-pink-700 mb-3">🛒 Review Items</h4>
          <ul className="divide-y divide-gray-200">
            {cartItems.map((item) => (
              <li key={item.id} className="py-2 flex justify-between">
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                </div>
                <span className="text-sm font-semibold text-pink-600">
                  ₹{item.price * item.quantity}
                </span>
                <button
                  onClick={() =>
                    setCartItems(cartItems.filter((cartItem) => cartItem.id !== item.id))
                  }
                  className="text-red-500 hover:text-red-700"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-3 text-sm text-gray-700">
            Cart Total: ₹{cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)}
          </div>
          <div className="flex justify-end gap-2 mt-3">
            <button
              onClick={() => setShowPreview(false)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Close
            </button>
            <button className="bg-green-600 text-white px-2 py-1 rounded">
              <Link to="/cart">Cart</Link>
            </button>
          </div>
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;
