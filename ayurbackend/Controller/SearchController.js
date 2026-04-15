

const Product = require("../models/Product");

exports.searchProducts = async (req, res) => {
  try {
    const query = req.query.query;
    if (!query || query.length < 2) {
      return res.json([]);
    }

    const products = await Product.find({
      name: { $regex: query, $options: "i" }
    }).limit(5);

    res.json(products);
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
