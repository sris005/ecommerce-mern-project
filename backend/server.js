const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(express.json());
app.use(cors());


app.get("/", (req, res) => {
  res.send("API running...");
});


app.get("/api/products", (req, res) => {
  res.json([
    { id: 1, name: "T-shirt", price: 499, image: "/t-shirt.jpg" },
    { id: 2, name: "Shoes", price: 999, image: "/shoes.jpg" },
    { id: 3, name: "Watch", price: 1999, image: "/watch.jpg" },
    { id: 4, name: "Bag", price: 799, image: "/bag.jpg" },
    { id: 5, name: "Cap", price: 299, image: "/cap.jpg" },
    { id: 6, name: "Jeans", price: 1299, image: "/jeans.jpg" },
  ]);
});


mongoose
  .connect("mongodb://127.0.0.1:27017/ecommerce")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


  
app.listen(5000, () => console.log("Server running on 5000"));