import products from "../products";

function Ayurvedic() {
  const ayurvedicProducts = products.filter(
    (p) => p.category === "Ayurvedic"
  );

  return (
    <div className="pt-24 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-green-800 mb-8 text-center">
        Ayurvedic Medicines 🌿
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {ayurvedicProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition"
          >
            <img src={product.image} alt={product.name} className="rounded-lg mb-4" />
            <h3 className="text-xl font-semibold">{product.name}</h3>
            <p className="text-green-700 font-medium mt-2">₹{product.price}</p>
            <button className="mt-4 bg-green-700 text-white w-full py-2 rounded-full hover:bg-green-800">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Ayurvedic;
