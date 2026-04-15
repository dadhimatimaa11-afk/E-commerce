require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// ✅ MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

/* -------------------- OFFERS (Mobile Numbers) -------------------- */
const offerSchema = new mongoose.Schema({ mobile: String });
const Offer = mongoose.model("Offer", offerSchema);

app.post("/api/offer", async (req, res) => {
  try {
    const { mobile } = req.body;
    const newOffer = new Offer({ mobile });
    await newOffer.save();
    res.json({ success: true, message: "Mobile number saved to MongoDB!" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error saving mobile number" });
  }
});

app.get("/api/offer", async (req, res) => {
  try {
    const offers = await Offer.find();
    res.json(offers);
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching mobile numbers" });
  }
});

app.delete("/api/offer/:id", async (req, res) => {
  try {
    await Offer.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Mobile number deleted successfully!" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error deleting mobile number" });
  }
});

app.put("/api/offer/:id", async (req, res) => {
  try {
    const updatedOffer = await Offer.findByIdAndUpdate(
      req.params.id,
      { mobile: req.body.mobile },
      { new: true }
    );
    res.json({ success: true, message: "Mobile number updated successfully!", data: updatedOffer });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error updating mobile number" });
  }
});

/* -------------------- CONTACT FORM -------------------- */
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;
  try {
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Contact Form Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    });

    res.json({ success: true, message: "Message sent successfully!" });
  } catch (err) {
    console.error("❌ Email Error:", err);
    res.status(500).json({ success: false, message: "Failed to send message" });
  }
});

/* -------------------- CART PRODUCTS -------------------- */
const cartSchema = new mongoose.Schema({
  name: String,
  brand: String,
  price: Number,
  image: String
});
const Cart = mongoose.model("Cart", cartSchema);

app.post("/api/cart", async (req, res) => {
  try {
    const product = new Cart(req.body);
    await product.save();
    res.json({ success: true, message: "Product added to cart!", product });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error adding product to cart" });
  }
});

app.get("/api/cart", async (req, res) => {
  try {
    const products = await Cart.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching cart products" });
  }
});

app.delete("/api/cart/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Product removed from cart!" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error removing product" });
  }
});

/* -------------------- SEARCH + TRENDING -------------------- */
const searchSchema = new mongoose.Schema({
  query: String,
  count: { type: Number, default: 1 }
});
const Search = mongoose.model("Search", searchSchema);

// Save search queries
app.post("/api/search", async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ success: false, message: "Query required" });

    let existing = await Search.findOne({ query });
    if (existing) {
      existing.count += 1;
      await existing.save();
    } else {
      await new Search({ query }).save();
    }

    res.json({ success: true, message: "Search saved!" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error saving search" });
  }
});

// Get trending searches
app.get("/api/trending", async (req, res) => {
  try {
    const trending = await Search.find().sort({ count: -1 }).limit(5);
    res.json(trending);
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching trending searches" });
  }
});

// ✅ Product suggestions for search bar
const productSchema = new mongoose.Schema({
  name: String,
  brand: String,
  price: Number,
  image: String
});
const Product = mongoose.model("Product", productSchema);

app.get("/api/suggestions", async (req, res) => {
  try {
    const { query } = req.query;
    if (!query || query.length < 2) return res.json([]);

    const products = await Product.find({
      name: { $regex: query, $options: "i" }
    }).limit(5);

    res.json(products);
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching suggestions" });
  }
});

/* -------------------- OTP LOGIN (Dummy) -------------------- */
const otpStore = {};

app.post("/api/send-otp", async (req, res) => {
  try {
    const { mobile } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000);
    otpStore[mobile] = otp;

    console.log(`OTP for ${mobile}: ${otp}`);
    res.json({ success: true, message: "OTP generated successfully (check console in dev)" });
  } catch (err) {
    console.error("❌ OTP Error:", err);
    res.status(500).json({ success: false, message: "Failed to generate OTP" });
  }
});

app.post("/api/verify-otp", async (req, res) => {
  try {
    const { mobile, otp } = req.body;
    if (otpStore[mobile] && otpStore[mobile] == otp) {
      res.json({ success: true, message: "Login successful" });
    } else {
      res.json({ success: false, message: "Invalid OTP" });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: "Error verifying OTP" });
  }
});

/* -------------------- START SERVER -------------------- */
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
