import React, { useState } from "react";

function RecommendedProducts({ addToCart, cartItems = [], setCartItems }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const recommended = [
    { id: 201, name: "Asclepius Toothpaste", brand: "Asclepius", price: 250, image: "https://example.com/toothpaste.jpg", description: "Body-balancing • Energizing • Immune-support • Antioxidant-rich" },
    { id: 202, name: "Raagi Biscuits (75Gm)", brand: "Sri Nanjundeshwara", price: 40, image: "https://example.com/raagi.jpg", description: "Nutritious • Fiber-rich • Energy-boosting • Improves digestion • Calcium-rich" },
    { id: 203, name: "Shilajit Gold Resin (20Gm)", brand: "Kapiva", price: 1549, image: "https://example.com/shilajit.jpg", description: "Vitality • Powerful Antioxidant • Mineral-rich • Anti-aging • Cognitive • Immunity" },
    { id: 204, name: "Flax Seeds Raw (100Gm)", brand: "Brihatri", price: 99, image: "https://example.com/flax.jpg", description: "Reducing Obesity • Fibrous • Heart-healthy • Metabolic • Protein-rich • Digestive" },
  ];

  const updateQuantity = (id, amount) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  return (
    <section className="bg-pink-50 py-6 mt-6">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-lg font-bold text-pink-700 mb-4">Before you checkout…</h2>
        <p className="text-gray-600 mb-4 text-xs">#AyurvedaForEveryLifestyle • Last-minute Buy!</p>

        {/* ✅ Product list */}
        <div className="space-y-2">
          {recommended.map((product) => {
            const inCart = cartItems.find((item) => item.id === product.id);

            return (
              <div key={product.id} className="bg-white rounded shadow p-3 flex items-center justify-between">
                <img src={product.image} alt={product.name} className="w-24 h-24 object-cover rounded" />
                <div className="flex-1 px-3">
                  <h3 className="text-sm font-semibold">{product.name}</h3>
                  <p className="text-xs text-gray-500">{product.brand}</p>
                  <p className="text-pink-700 font-bold text-sm">₹{product.price}</p>
                </div>
                <div className="flex gap-2">
                  {inCart ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(product.id, -1)}
                        className="bg-red-500 text-white px-2 rounded"
                      >
                        -
                      </button>
                      <span className="font-semibold">{inCart.quantity}</span>
                      <button
                        onClick={() => updateQuantity(product.id, 1)}
                        className="bg-green-500 text-white px-2 rounded"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-pink-600 text-white text-xs px-2 py-1 rounded hover:bg-pink-700"
                    >
                      Add
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="bg-gray-300 text-black text-xs px-2 py-1 rounded hover:bg-gray-400"
                  >
                    View
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ✅ Modal for product details */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-lg p-6 w-96">
              <h2 className="text-lg font-bold mb-2">{selectedProduct.name}</h2>
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-40 object-cover rounded mb-3" />
              <p className="text-sm text-gray-600 mb-2">{selectedProduct.brand}</p>
              <p className="text-sm text-gray-500 mb-2">{selectedProduct.description}</p>
              <p className="text-pink-700 font-bold mb-4">₹{selectedProduct.price}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="bg-pink-600 text-white px-3 py-1 rounded hover:bg-pink-700"
                >
                  Add To Cart
                </button>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default RecommendedProducts;
