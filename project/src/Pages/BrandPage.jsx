import { useParams, Link } from "react-router-dom";

const BrandPage = () => {
  const { brand } = useParams();

  // Dummy product data (replace with API later)
  const products = [
    { id: 1, name: "Hamdard Roghan Badam", brand: "Hamdard", price: 150, discount: 10, image: "https://www.jiomart.com/images/product/600x600/490268406/hamdard-roghan-badam-shirin-oil-25-ml-product-images-o490268406-p490268406-4-202203281304.jpg" },
    { id: 2, name: "Hamdard Safi", brand: "Hamdard", price: 120, discount: 5, image: "https://m.media-amazon.com/images/I/51e+QAiP5OL._SL1000_.jpg" },
    { id: 3, name: "Hamdard Joshina", brand: "Hamdard", price: 90, discount: 8, image: "https://d25f87opgd5a05.cloudfront.net/Products_488825_B483_1223032345.jpg" },
    { id: 4, name: "Hamdard Cinkara", brand: "Hamdard", price: 200, discount: 12, image: "https://tse3.mm.bing.net/th/id/OIP.Yh1hUuV_ZkSKvlKegqhchgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 5, name: "Hamdard Itrifal", brand: "Hamdard", price: 180, discount: 10, image: "https://product.dawaai.pk/400/hamitr43305_1656584569_2.png" },
    { id: 6, name: "Hamdard Majun", brand: "Hamdard", price: 160, discount: 7, image: "https://tse2.mm.bing.net/th/id/OIP.fHqQIePZwndq-AedJEyGLwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },

    { id: 7, name: "Dabur Chyawanprash", brand: "Dabur", price: 320, discount: 20, image: "https://tse3.mm.bing.net/th/id/OIP.f63RKw5PrwSe_qH02qLJOQHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 8, name: "Dabur Honey", brand: "Dabur", price: 150, discount: 10, image: "https://cdn.grofers.com/app/assets/products/sliding_images/jpeg/404bd90b-7549-4014-91d0-9f287481a7ab.jpg?ts=1724826760" },
    { id: 9, name: "Dabur Amla Juice", brand: "Dabur", price: 180, discount: 15, image: "https://th.bing.com/th/id/R.137d4111eabab1d57c1a6c4cf1fbe23e?rik=gRdxQhL9PDHxDg&riu=http%3a%2f%2fayushmedi.com%2fcdn%2fshop%2ffiles%2fDabur-Amla-Juice.jpg%3fv%3d1749159610&ehk=jEb7aTQR7PKSCVzJysiJlrKXroWg84fi94N0lHXAOaQ%3d&risl=&pid=ImgRaw&r=0" },
    { id: 10, name: "Dabur Giloy", brand: "Dabur", price: 200, discount: 12, image: "https://m.media-amazon.com/images/I/71mqXwX6yUL.jpg" },
    { id: 11, name: "Dabur Ashwagandha", brand: "Dabur", price: 250, discount: 18, image: "https://www.ayurcentralonline.com/wp-content/uploads/webp_images/ac_m_13845.webp" },
    { id: 12, name: "Dabur Triphala", brand: "Dabur", price: 220, discount: 10, image: "https://www.ayurcentralonline.com/wp-content/uploads/2022/07/3734-700x700.png" },
  ];

  // Sidebar brand list
  const brands = [
    "All Brands",
    "Hamdard",
    "Dabur",
    "Himalaya",
    "Zandu",
    "Charak",
    "Sri Sri",
    "Maharishi",
    "Patanjali",
    "Kairali",
    "Shri Mohta",
    "Dindayal",
    "Asclepius",
    "BIQQEM",
  ];

  // Filter products by brand
  const filteredProducts =
    brand.toLowerCase() === "all brands".toLowerCase()
      ? products
      : products.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());

  // Show only 6 products per brand page
  const productsToShow =
    brand.toLowerCase() === "all brands".toLowerCase()
      ? filteredProducts // show all products if "All Brands"
      : filteredProducts.slice(0, 6); // show only 6 for specific brand

  return (
    <div className="flex max-w-7xl mx-auto px-6 py-12 gap-8">
      {/* Sidebar */}
      <aside className="w-64 bg-green-50 rounded-xl shadow-md p-6">
        <h3 className="font-bold text-green-700 mb-4">Brands</h3>
        <ul className="space-y-2">
          {brands.map((b, i) => (
            <li key={i}>
              <Link
                to={`/brands/${b.toLowerCase()}`}
                className={`block px-3 py-2 rounded-md hover:bg-green-200 transition ${
                  brand.toLowerCase() === b.toLowerCase() ? "bg-green-300 font-semibold" : ""
                }`}
              >
                {b}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Products Section */}
      <main className="flex-1">
        <h2 className="text-xl font-bold text-green-700 mb-6">
          {brand} Products
        </h2>
      <div className="flex flex-wrap gap-4">
  {productsToShow.map((product) => (
    <div
      key={product.id}
      className="w-60 hover:   bg-white rounded-md shadow-sm overflow-hidden transform transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Product Image */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-60 object-cover"
        />
        {product.discount > 0 && (
          <span className="absolute top-1 left-1 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">
            -{product.discount}%
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="p-2 space-y-1">
        <h3 className="text-xs font-semibold text-gray-800 hover:text-green-700 transition">
          {product.name}
        </h3>
        <p className="text-[10px] text-gray-500">{product.brand}</p>

        <div className="flex justify-between items-center">
          <span className="text-green-700 font-bold text-sm">₹{product.price}</span>
          <button className="bg-green-600 text-white px-2 py-0.5 rounded-full text-[10px] hover:bg-green-700 transition active:scale-95">
            Add
          </button>
        </div>
      </div>
    </div>
  ))}
</div>

      </main>
    </div>
  );
};

export default BrandPage;
