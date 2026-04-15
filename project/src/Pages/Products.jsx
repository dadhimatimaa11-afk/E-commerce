import products from "../products";

function Products() {
  return (
    <div className="pt-24 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-green-800 mb-8 text-center">
        Our Products 🌿
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
          >
            <img
              src={product.image}
              alt={product.name}
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold">{product.name}</h3>
            <p className="text-green-700 font-medium mt-2">
              {product.price}
            </p>

            <a
              href="https://wa.me/919783865031"
              target="_blank"
              className="block mt-4 bg-green-700 text-white text-center py-2 rounded-full hover:bg-green-800 transition"
            >
              Order on WhatsApp
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
