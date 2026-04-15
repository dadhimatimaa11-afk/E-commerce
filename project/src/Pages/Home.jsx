import { useState } from "react";
import "../App.css"; // CSS animations ke liye
import BrandSelector from "../component/BrandSelector";
import AyurvedaBenefits from "../component/AyurvedaBenefits";
import Footer from "../component/Footer";




  

function Home({ addToCart, cart, setCart }) {
  
  // 🛒 Cart State

  const [selectedBrand, setSelectedBrand] = useState("All");

  // 🛍 Products Data
  const products = [
    {
      id: 1,
      name: "Dabur Chyawanprash",
      brand: "Dabur",
      price: 320,
      image:
        "https://assets.truemeds.in/Images/ProductImage/TM-HECA1-000528/DABUR-CHYAWANPRASH-3X-IMMUNITY--550-GM_dabur-chyawanprash-3x-immunity-550-gm--TM-HECA1-000528_1.png",
    },
    {
      id: 2,
      name: "Himalaya Brahmi Syrup",
      brand: "Himalaya",
      price: 180,
      image: "https://ayurvedaindore.com/wp-content/uploads/2024/01/96.png",
    },
    {
      id: 3,
      name: "Patanjali Aloe Vera Gel",
      brand: "Patanjali",
      price: 95,
      image:
        "https://houseofspices.co.nz/wp-content/uploads/2021/05/Patanjali-Saundarya-Aloevera-Gel-1605253062-10014719-1.jpg",
    },
    {
      id: 4,
      name: "Sri Sri Brahmi Tablets",
      brand: "Sri Sri",
      price: 210,
      image:
        "https://storage.googleapis.com/shy-pub/326956/Brahmi-tablet_c20a0ff4-5f9a-4c36-a802-170632e7f15d-1756978584281.webp",
    },

     {
      id: 5,
      name: "Dabur Chyawanprash",
      brand: "Dabur",
      price: 320,
      image:
        "https://assets.truemeds.in/Images/ProductImage/TM-HECA1-000528/DABUR-CHYAWANPRASH-3X-IMMUNITY--550-GM_dabur-chyawanprash-3x-immunity-550-gm--TM-HECA1-000528_1.png",
    },
    {
      id: 6,
      name: "Himalaya Brahmi Syrup",
      brand: "Himalaya",
      price: 180,
      image: "https://ayurvedaindore.com/wp-content/uploads/2024/01/96.png",
    },
    {
      id: 7,
      name: "Patanjali Aloe Vera Gel",
      brand: "Patanjali",
      price: 95,
      image:
        "https://houseofspices.co.nz/wp-content/uploads/2021/05/Patanjali-Saundarya-Aloevera-Gel-1605253062-10014719-1.jpg",
    },
    {
      id: 8,
      name: "Sri Sri Brahmi Tablets",
      brand: "Sri Sri",
      price: 210,
      image:
        "https://storage.googleapis.com/shy-pub/326956/Brahmi-tablet_c20a0ff4-5f9a-4c36-a802-170632e7f15d-1756978584281.webp",
    },
     {
      id: 9,
      name: "Dabur Chyawanprash",
      brand: "Dabur",
      price: 320,
      image:
        "https://assets.truemeds.in/Images/ProductImage/TM-HECA1-000528/DABUR-CHYAWANPRASH-3X-IMMUNITY--550-GM_dabur-chyawanprash-3x-immunity-550-gm--TM-HECA1-000528_1.png",
    },
    {
      id: 10,
      name: "Himalaya Brahmi Syrup",
      brand: "Himalaya",
      price: 180,
      image: "https://ayurvedaindore.com/wp-content/uploads/2024/01/96.png",
    },
    {
      id: 11,
      name: "Patanjali Aloe Vera Gel",
      brand: "Patanjali",
      price: 95,
      image:
        "https://houseofspices.co.nz/wp-content/uploads/2021/05/Patanjali-Saundarya-Aloevera-Gel-1605253062-10014719-1.jpg",
    },
    {
      id: 12,
      name: "Sri Sri Brahmi Tablets",
      brand: "Sri Sri",
      price: 210,
      image:
        "https://storage.googleapis.com/shy-pub/326956/Brahmi-tablet_c20a0ff4-5f9a-4c36-a802-170632e7f15d-1756978584281.webp",
    },
     {
      id: 13,
      name: "Dabur Chyawanprash",
      brand: "Dabur",
      price: 320,
      image:
        "https://assets.truemeds.in/Images/ProductImage/TM-HECA1-000528/DABUR-CHYAWANPRASH-3X-IMMUNITY--550-GM_dabur-chyawanprash-3x-immunity-550-gm--TM-HECA1-000528_1.png",
    },
    {
      id: 14,
      name: "Himalaya Brahmi Syrup",
      brand: "Himalaya",
      price: 180,
      image: "https://ayurvedaindore.com/wp-content/uploads/2024/01/96.png",
    },
    {
      id: 15,
      name: "Patanjali Aloe Vera Gel",
      brand: "Patanjali",
      price: 95,
      image:
        "https://houseofspices.co.nz/wp-content/uploads/2021/05/Patanjali-Saundarya-Aloevera-Gel-1605253062-10014719-1.jpg",
    },
    {
      id: 16,
      name: "Sri Sri Brahmi Tablets",
      brand: "Sri Sri",
      price: 210,
      image:
        "https://storage.googleapis.com/shy-pub/326956/Brahmi-tablet_c20a0ff4-5f9a-4c36-a802-170632e7f15d-1756978584281.webp",
    },
     {
      id: 17,
      name: "Dabur Chyawanprash",
      brand: "Dabur",
      price: 320,
      image:
        "https://assets.truemeds.in/Images/ProductImage/TM-HECA1-000528/DABUR-CHYAWANPRASH-3X-IMMUNITY--550-GM_dabur-chyawanprash-3x-immunity-550-gm--TM-HECA1-000528_1.png",
    },
    {
      id: 18,
      name: "Himalaya Brahmi Syrup",
      brand: "Himalaya",
      price: 180,
      image: "https://ayurvedaindore.com/wp-content/uploads/2024/01/96.png",
    },
    {
      id: 19,
      name: "Patanjali Aloe Vera Gel",
      brand: "Patanjali",
      price: 95,
      image:
        "https://houseofspices.co.nz/wp-content/uploads/2021/05/Patanjali-Saundarya-Aloevera-Gel-1605253062-10014719-1.jpg",
    },
    {
      id: 20,
      name: "Sri Sri Brahmi Tablets",
      brand: "Sri Sri",
      price: 210,
      image:
        "https://storage.googleapis.com/shy-pub/326956/Brahmi-tablet_c20a0ff4-5f9a-4c36-a802-170632e7f15d-1756978584281.webp",
    },
     {
      id: 21,
      name: "Dabur Chyawanprash",
      brand: "Dabur",
      price: 320,
      image:
        "https://assets.truemeds.in/Images/ProductImage/TM-HECA1-000528/DABUR-CHYAWANPRASH-3X-IMMUNITY--550-GM_dabur-chyawanprash-3x-immunity-550-gm--TM-HECA1-000528_1.png",
    },
    {
      id: 22,
      name: "Himalaya Brahmi Syrup",
      brand: "Himalaya",
      price: 180,
      image: "https://ayurvedaindore.com/wp-content/uploads/2024/01/96.png",
    },
    {
      id: 23,
      name: "Patanjali Aloe Vera Gel",
      brand: "Patanjali",
      price: 95,
      image:
        "https://houseofspices.co.nz/wp-content/uploads/2021/05/Patanjali-Saundarya-Aloevera-Gel-1605253062-10014719-1.jpg",
    },
    {
      id: 24,
      name: "Sri Sri Brahmi Tablets",
      brand: "Sri Sri",
      price: 210,
      image:
        "https://storage.googleapis.com/shy-pub/326956/Brahmi-tablet_c20a0ff4-5f9a-4c36-a802-170632e7f15d-1756978584281.webp",
    },
  ];

// ✅ Brands list
  const brands = ["All", ...new Set(products.map((p) => p.brand))];
  

  // 💰 Total Price
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity ,0);
  
  // 🔍 Brand Filter Logic
  const filteredProducts =
    selectedBrand === "All"
      ? products
      : products.filter((product) => product.brand === selectedBrand);

  return (
    <>
 

  <div className="space-y-12">
    {/* 🛒 Cart Bar */}
    <div className="bg-green-800 text-white text-center py-2 font-medium">
      🛒 Items: {cart.reduce((sum, item) => sum + item.quantity, 0)} | Total: ₹
      {cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
    </div>
  </div>


      {/* 🌿 Hero Section */}
      <section className="bg-green-50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center px-6 py-20 gap-10">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-green-800 leading-tight ">
              🌿 Welcome to Shree Dadhimati Ayurvedic Store
            </h1>
            <p className="text-gray-700 text-lg">
              Authentic Ayurvedic products for your health and wellness.
            </p>

            <div className="flex gap-4">
              <a
                href="/about"
                className="bg-green-700 text-white px-6 py-3 rounded-full hover:bg-green-800 transition"
              >
                Learn More
              </a>
              <a
                href="/contact"
                className="border border-green-700 text-green-700 px-6 py-3 rounded-full hover:bg-green-100 transition"
              >
                Contact Us
              </a>
            </div>
          </div>

          

          <div className="flex-1 flex flex-col items-center gap-6">
            {/* Static Hero Image */}
            <img
              src="https://www.ayurcentralonline.com/wp-content/uploads/webp_images/Untitled-design-55-scaled.webp"
              alt="Ayurvedic Products"
              className="max-w-full max-w-lg rounded-2xl shadow-xl h-80"
            />

            {/* 🌿 Heading for Herbal Juices */}
            <h2 className="text-2xl font-bold text-green-800 mt-6">
              Refresh Your New Year with Pure Herbal Juices
            </h2>

            {/* 🌿 Image Row with Hover Rotate + Shop Now */}
            <div className="flex gap-6 mt-6">
              {[
                "https://www.jaimamart.com/v1/public/storage/products/61dcxhxyepl-sl1280-1.jpg",
                "https://jaimamart.com/storage/products/81mysuamil-sl1500.jpg",
                "https://assets.truemeds.in/Images/ProductImage/TM-HECA1-000528/DABUR-CHYAWANPRASH-3X-IMMUNITY--550-GM_dabur-chyawanprash-3x-immunity-550-gm--TM-HECA1-000528_1.png",
                "https://storage.googleapis.com/shy-pub/326956/Brahmi-tablet_c20a0ff4-5f9a-4c36-a802-170632e7f15d-1756978584281.webp",
              ].map((src, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <img
                    src={src}
                    alt={`juice-${i}`}
                    className="w-32 h-32 object-cover rounded-full shadow-md transition-transform duration-500 hover:rotate-180"
                  />
                  <button
                
                  className="bg-green-700 text-white px-4 py-1 rounded-full text-xs hover:bg-green-800 transition">
                    
                   Shop Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

       
   

      {/* 🌿 Ayurvedic Medicine Section */}
<section className="bg-white py-12">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-green-800 mb-8 text-center">
      Ayurvedic Medicine
    </h2>

    {/* Infinite Horizontal Slider */}
    <div className="overflow-hidden w-full">
      <div className="flex animate-marquee gap-6">
        {[
          "https://ayurvedaindore.com/wp-content/uploads/2024/01/96.png",
          "https://houseofspices.co.nz/wp-content/uploads/2021/05/Patanjali-Saundarya-Aloevera-Gel-1605253062-10014719-1.jpg",
          "https://assets.truemeds.in/Images/ProductImage/TM-HECA1-000528/DABUR-CHYAWANPRASH-3X-IMMUNITY--550-GM_dabur-chyawanprash-3x-immunity-550-gm--TM-HECA1-000528_1.png",
          "https://storage.googleapis.com/shy-pub/326956/Brahmi-tablet_c20a0ff4-5f9a-4c36-a802-170632e7f15d-1756978584281.webp",
          "https://www.jaimamart.com/v1/public/storage/products/61dcxhxyepl-sl1280-1.jpg",
          "https://jaimamart.com/storage/products/81mysuamil-sl1500.jpg",
          "https://5.imimg.com/data5/SELLER/Default/2023/7/329947939/ZX/AB/XY/181947474/ayurvedic-herbal-medicine.jpg",
          "https://www.netmeds.com/images/product-v1/600x600/1010000/patanjali_divya_madhunashini_vati_120_tablets_0_0.jpg",
        ].map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`medicine-${i}`}
            className="w-40 h-40 object-cover rounded-xl shadow-md flex-shrink-0 hover:scale-105 transition-transform duration-500"
          />
        ))}

        {/* Duplicate images for infinite loop */}
        {[
          "https://ayurvedaindore.com/wp-content/uploads/2024/01/96.png",
          "https://houseofspices.co.nz/wp-content/uploads/2021/05/Patanjali-Saundarya-Aloevera-Gel-1605253062-10014719-1.jpg",
          "https://assets.truemeds.in/Images/ProductImage/TM-HECA1-000528/DABUR-CHYAWANPRASH-3X-IMMUNITY--550-GM_dabur-chyawanprash-3x-immunity-550-gm--TM-HECA1-000528_1.png",
          "https://storage.googleapis.com/shy-pub/326956/Brahmi-tablet_c20a0ff4-5f9a-4c36-a802-170632e7f15d-1756978584281.webp",
          "https://www.jaimamart.com/v1/public/storage/products/61dcxhxyepl-sl1280-1.jpg",
          "https://jaimamart.com/storage/products/81mysuamil-sl1500.jpg",
          "https://5.imimg.com/data5/SELLER/Default/2023/7/329947939/ZX/AB/XY/181947474/ayurvedic-herbal-medicine.jpg",
          "https://www.netmeds.com/images/product-v1/600x600/1010000/patanjali_divya_madhunashini_vati_120_tablets_0_0.jpg",
        ].map((src, i) => (
          <img
            key={`dup-${i}`}
            src={src}
            alt={`medicine-dup-${i}`}
            className="w-40 h-40 object-cover rounded-xl shadow-md flex-shrink-0 hover:scale-105 transition-transform duration-500"
          />
        ))}
      </div>
    </div>
  </div>
</section>

{/* 🏷 Shop by Brand */}
<section className="max-w-7xl mx-auto px-6 py-16">
  <h2 className="text-3xl font-bold text-center text-green-800 mb-10">
    Shop by Brand
  </h2>

  <div className="flex flex-wrap justify-center gap-4">
    {["All", "Dabur", "Patanjali", "Himalaya", "Sri Sri"].map((brand) => (
      <button
        key={brand}
        onClick={() => setSelectedBrand(brand)}
        className={`px-5 py-2 rounded-full border transition ${
          selectedBrand === brand
            ? "bg-green-700 text-white"
            : "bg-white text-green-700 border-green-700 hover:bg-green-100"
        }`}
      >
        
      </button>
    ))}
  </div>
</section>



      {/* 🏷 Shop by Brand */}
      <BrandSelector 
      brands={brands}
      selectedBrand={selectedBrand} 
      setSelectedBrand={setSelectedBrand}/>

     {/* 🛍 Featured Products */}
<section className="bg-gradient-to-b from-green-50 to-white py-16">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center text-green-900 mb-12">
      Featured Products
    </h2>

    <div className="flex flex-wrap justify-center gap-8">
      {filteredProducts.map((product) => {
        const inCart = cart.find((item) => item.id === product.id);

        return (
          <div
            key={product.id}
            className="w-64 bg-white rounded-xl shadow-md hover:shadow-xl transition hover:-translate-y-2"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-60 object-cover rounded-t-xl"
            />

            <div className="p-4 space-y-2">
              <h3 className="font-medium text-gray-800 text-sm">{product.name}</h3>

              <div className="flex justify-between items-center">
                <span className="text-green-700 font-semibold">₹{product.price}</span>

                {inCart ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        setCart(
                          cart.map((item) =>
                            item.id === product.id && item.quantity > 1
                              ? { ...item, quantity: item.quantity - 1 }
                              : item
                          )
                        )
                      }
                      className="bg-red-500 text-white px-2 rounded"
                    >
                      -
                    </button>
                    <span>{inCart.quantity}</span>
                    <button
                      onClick={() =>
                        setCart(
                          cart.map((item) =>
                            item.id === product.id
                              ? { ...item, quantity: item.quantity + 1 }
                              : item
                          )
                        )
                      }
                      className="bg-green-500 text-white px-2 rounded"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                         console.log("Add clicked:", product);
                             addToCart(product);
  }}
                    className="bg-green-700 text-white px-3 py-1 rounded-full text-xs hover:bg-green-800 transition active:scale-95"
                  >
                    Add
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>



      {/* 🌿 Skin Care Banner */}
<section className="bg-gradient-to-r from-pink-100 via-white to-pink-200 py-16">
  <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
    
    {/* Left Side Text */}
    <div className="flex-1 space-y-4 text-left">
      <h2 className="text-4xl font-bold text-pink-700">
        Fresh Start, Glowing Skin
      </h2>
         <h2 className="text-4xl font-bold text-pink-700">
        Refresh your natural beauty
      </h2>
    </div>

    {/* Right Side Image with Hover Zoom */}
    <div className="flex-1 flex justify-center">
      <img
        src="https://th.bing.com/th/id/R.368e1b975d23933ea3c78da34746eac0?rik=QoF5voPHtbmaHA&riu=http%3a%2f%2fwww.baidyanathayurved.com%2fcdn%2fshop%2farticles%2fAyurvedic_33b1ff41-5304-4b48-92d8-e85f4595d9f9.jpg%3fv%3d1735206686&ehk=vQcLKTgK3F8D0ZbeiL5cdZDiCVv59wk%2fYFM%2fGtL0rpA%3d&risl=&pid=ImgRaw&r=0"
        alt="Skin Care Banner"
        className="rounded-3xl shadow-xl h-90 object-cover transition-transform duration-600 hover:scale-130"
      />
    </div>
  </div>
</section>


{/* 🌿 Skin Care Products Section */}
<section className="bg-gradient-to-r from-pink-50 via-white to-pink-100 py-16">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center text-pink-700 mb-12">
      Skin Care Products
    </h2>

    <div className="flex flex-wrap justify-center gap-8">
      {[
        {
          id: 1,
          name: "Clear Complexion Brightening Face Wash",
          brand: "Himalaya",
          price: 115,
          image: "https://example.com/facewash.jpg",
        },
        {
          id: 2,
          name: "Men Moisturising Face Wash",
          brand: "Jovees",
          price: 225,
          image: "https://example.com/menwash.jpg",
        },
        {
          id: 3,
          name: "Orange Peel Soap",
          brand: "Biotique",
          price: 100,
          image: "https://example.com/orangesoap.jpg",
        },
        {
          id: 4,
          name: "Herbal Face Pack",
          brand: "Aptayu",
          price: 105,
          image: "https://example.com/facepack.jpg",
        },
      ].map((product) => {
        const inCart = cart.find((item) => item.id === product.id);

        return (
          <div
            key={product.id}
            className="w-64 bg-white rounded-xl shadow-md hover:shadow-xl transition hover:-translate-y-2"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-60 object-cover rounded-t-xl"
            />

            <div className="p-4 space-y-2">
              <h3 className="font-medium text-gray-800 text-sm">{product.name}</h3>
              <p className="text-xs text-gray-500">{product.brand}</p>

              <div className="flex justify-between items-center">
                <span className="text-pink-700 font-semibold">₹{product.price}</span>

                {inCart ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        setCart(
                          cart.map((item) =>
                            item.id === product.id && item.quantity > 1
                              ? { ...item, quantity: item.quantity - 1 }
                              : item
                          )
                        )
                      }
                      className="bg-red-500 text-white px-2 rounded"
                    >
                      -
                    </button>
                    <span>{inCart.quantity}</span>
                    <button
                      onClick={() =>
                        setCart(
                          cart.map((item) =>
                            item.id === product.id
                              ? { ...item, quantity: item.quantity + 1 }
                              : item
                          )
                        )
                      }
                      className="bg-green-500 text-white px-2 rounded"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-pink-600 text-white px-3 py-1 rounded-full text-xs hover:bg-pink-700 transition active:scale-95"
                  >
                    Add
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>


{/* 🌿 Shop by Store Section */}
<section className="bg-gradient-to-r from-orange-50 via-white to-yellow-100 py-16">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center text-orange-700 mb-12">
      Shop by Store
    </h2>

    {/* Vertical Big Boxes */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {[
        {
          title: "Men's Health Store",
          images: [
            "https://example.com/men1.jpg",
            "https://example.com/men2.jpg",
            "https://example.com/men3.jpg",
            "https://example.com/men4.jpg",
          ],
        },
        {
          title: "Women's Wellness Store",
          images: [
            "https://example.com/women1.jpg",
            "https://example.com/women2.jpg",
            "https://example.com/women3.jpg",
            "https://example.com/women4.jpg",
          ],
        },
        {
          title: "Kids' Care Store",
          images: [
            "https://example.com/kids1.jpg",
            "https://example.com/kids2.jpg",
            "https://example.com/kids3.jpg",
            "https://example.com/kids4.jpg",
          ],
        },
         {
          title: "Elder Wellness Store",
          images: [
            "https://example.com/kids1.jpg",
            "https://example.com/kids2.jpg",
            "https://example.com/kids3.jpg",
            "https://example.com/kids4.jpg",
          ],
        },
         {
          title: "Daily Essentials Store",
          images: [
            "https://example.com/kids1.jpg",
            "https://example.com/kids2.jpg",
            "https://example.com/kids3.jpg",
            "https://example.com/kids4.jpg",
          ],
        },
         {
          title: "Immunity Care Store",
          images: [
            "https://example.com/kids1.jpg",
            "https://example.com/kids2.jpg",
            "https://example.com/kids3.jpg",
            "https://example.com/kids4.jpg",
          ],
        },
      ].map((store, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform duration-500"
        >
          {/* 4 Bigger Horizontal Circles inside */}
          <div className="flex justify-center gap-6 mb-4">
            {store.images.map((src, j) => (
              <img
                key={j}
                src={src}
                alt={`${store.title}-${j}`}
                className="w-28 h-28 object-cover rounded-full shadow-md"
              />
            ))}
          </div>
          <h3 className="text-base font-semibold text-gray-700">
            {store.title}
          </h3>
        </div>
      ))}
    </div>
  </div>
</section>

{/* 🌿 Trending Herbal Products Section */}
<section className="bg-gradient-to-r from-green-50 via-white to-green-100 py-12">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
      Trending Herbal Products
    </h2>

    {/* Horizontal Scroll */}
    <div className="flex overflow-x-auto gap-6 pb-4">
      {[
        { id :1,
          name: "Acti Maxx Malt (400Gm)",
          brand: "Caram Health",
          price: 361,
          image: "https://example.com/acti-maxx.jpg",
        },
        { id: 2,
          name: "Agnikumar Ras (80Tabs)",
          brand: "Baidyanath",
          price: 112,
          image: "https://example.com/agnikumar.jpg",
        },
        { id: 3,
          name: "Agnipalini Syrup",
          brand: "Acharya Shushrutha",
          price: 188,
          image: "https://example.com/agnipalini.jpg",
        },
        { id: 4,
          name: "Aloe Health Plus Juice",
          brand: "Vitromed Healthcare",
          price: 270,
          image: "https://example.com/aloe-health.jpg",
        },
        { id: 5,
          name: "Triphala Choorna (100Gm)",
          brand: "Sdm Ayurveda",
          price: 100,
          image: "https://example.com/triphala.jpg",
        },
        { id: 6,
          name: "Aloevera Juice (1Ltr)",
          brand: "Baidyanath",
          price: 234,
          image: "https://example.com/aloevera-baidyanath.jpg",
        },
        { id: 7,
          name: "Aloevera Juice",
          brand: "Krishna Pharmacy",
          price: 140,
          image: "https://example.com/aloevera-krishna.jpg",
        },
        ].map((product) => {
        const inCart = cart.find((item) => item.id === product.id);

        return (
          <div
            key={product.id}
            className="min-w-[220px] bg-white rounded-xl shadow-md hover:shadow-xl transition hover:-translate-y-2"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover rounded-t-xl"
            />
            <div className="p-4 space-y-2">
              <h3 className="font-medium text-gray-800 text-sm">{product.name}</h3>
              <p className="text-xs text-gray-500">{product.brand}</p>

              <div className="flex justify-between items-center">
                <span className="text-green-700 font-semibold">₹{product.price}</span>

                   {inCart ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        setCart(
                          cart.map((item) =>
                            item.id === product.id && item.quantity > 1
                              ? { ...item, quantity: item.quantity - 1 }
                              : item
                          )
                        )
                      }
                      className="bg-red-500 text-white px-2 rounded"
                    >
                      -
                    </button>
                     <span>{inCart.quantity}</span>
                    <button
                      onClick={() =>
                        setCart(
                          cart.map((item) =>
                            item.id === product.id
                              ? { ...item, quantity: item.quantity + 1 }
                              : item
                          )
                        )
                      }
                      className="bg-green-500 text-white px-2 rounded"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-green-600 text-white px-3 py-1 rounded-full text-xs hover:bg-green-700 transition active:scale-95"
                  >
                    Add
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>

{/* 🌿 Joint Pain Relief Section */}
<section className="bg-gradient-to-r from-yellow-50 via-white to-orange-100 py-12">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center text-orange-700 mb-8">
      Joint Pain Relief With Ayurvedic Medicines
    </h2>

    {/* Horizontal Scroll */}
    <div className="flex overflow-x-auto gap-6 pb-4">
      {[
        { id:1,
          name: "Aloprot Powder (200Gm)",
          brand: "Alopa Herbal Healthcare",
          price: 289,
          image: "https://example.com/aloprot.jpg",
        },
        { id: 2,
          name: "Agnipalini Syrup",
          brand: "Acharya Shushrutha",
          price: 188,
          image: "https://example.com/agnipalini.jpg",
        },
        { id: 3,
          name: "Adulsa Compound Syrup",
          brand: "Amrut Pharmaceuticals Belgaum",
          price: 84.5,
          image: "https://example.com/adulsa.jpg",
        },
        { id: 4,
          name: "Ajamamsa Rasayam (500Gm)",
          brand: "Vaidyaratnam",
          price: 403,
          image: "https://example.com/ajamamsa.jpg",
        },
        { id: 5,
          name: "Amla Murabha (500g)",
          brand: "Smartech",
          price: 140,
          image: "https://example.com/amla.jpg",
        },
        { id: 6,
          name: "Anandbhairawa Ras - Jwar (80Tabs)",
          brand: "Baidyanath",
          price: 120,
          image: "https://example.com/anandbhairawa.jpg",
        },
        {  id: 7,
          name: "Amrut Malam",
          brand: "Pharma",
          price: 103.01,
          image: "https://example.com/amrut.jpg",
        },
     
              ].map((product) => {
        const inCart = cart.find((item) => item.id === product.id);

        return (
          <div
            key={product.id}
            className="min-w-[220px] bg-white rounded-xl shadow-md hover:shadow-xl transition hover:-translate-y-2"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover rounded-t-xl"
            />
            <div className="p-4 space-y-2">
              <h3 className="font-medium text-gray-800 text-sm">{product.name}</h3>
              <p className="text-xs text-gray-500">{product.brand}</p>

              <div className="flex justify-between items-center">
                 <span className="text-orange-700 font-semibold">₹{product.price}</span>

                {inCart ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        setCart(
                          cart.map((item) =>
                            item.id === product.id && item.quantity > 1
                              ? { ...item, quantity: item.quantity - 1 }
                              : item
                          )
                        )
                      }
                      className="bg-red-500 text-white px-2 rounded"
                    >
                       -
                    </button>
                    <span>{inCart.quantity}</span>
                    <button
                      onClick={() =>
                        setCart(
                          cart.map((item) =>
                            item.id === product.id
                              ? { ...item, quantity: item.quantity + 1 }
                              : item
                          )
                        )
                      }
                      className="bg-green-500 text-white px-2 rounded"
                    >
                      +
                    </button>
                       </div>
                ) : (
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-orange-600 text-white px-3 py-1 rounded-full text-xs hover:bg-orange-700 transition active:scale-95"
                  >
                    Add
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>
  
  {/* 🌿 Ayurveda Marketplace Banner */}
<section className="bg-gradient-to-r from-yellow-50 via-white to-orange-100 py-16">
  <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
    
    {/* Left Side Text */}
    <div className="flex-1 space-y-4 text-left">
      <h2 className="text-4xl font-bold text-orange-700">
        Everything Ayurveda. One Marketplace.
      </h2>
      <p className="text-gray-700 text-lg">
        Begin the New Year with authentic Ayurveda, thoughtfully chosen for balance, vitality, and everyday wellness.
      </p>
      <p className="text-orange-600 font-semibold">
        Wishing you a healthy, mindful New Year 🍃
      </p>
      <button className="bg-orange-600 text-white px-6 py-2 rounded-full hover:bg-orange-700 transition">
        Start Your Wellness Journey
      </button>
    </div>

    {/* Right Side Full Image Showcase */}
    <div className="flex-1">
      <img
        src="https://wallpaperaccess.com/full/3030632.jpg"
        alt="Ashwagandha Banner"
        className="w-full h-96 object-cover rounded-2xl shadow-xl hover:scale-105 transition-transform duration-500"
      />
    </div>
  </div>

  



</section>


{/* Benefits + Footer */}

<section>
      <AyurvedaBenefits />
      <Footer />
      </section>
    </>
   ); 
}

export default Home;
