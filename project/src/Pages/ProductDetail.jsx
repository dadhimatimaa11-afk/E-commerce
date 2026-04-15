import { useParams } from "react-router-dom";

function ProductDetail({ products }) {
  const { id } = useParams();
  const product = products.find(p => p._id === id);

  if (!product) return <h2 className="p-6 text-red-600">Product not found</h2>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-green-800">{product.name}</h2>
      <p className="text-lg">Brand: {product.brand}</p>
      <p className="text-lg">Price: ₹{product.price}</p>
    </div>
  );
}

export default ProductDetail;
