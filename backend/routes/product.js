const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    { id: 1, name: "T-shirt", price: 499, image: "/t-shirt.jpg" },
    { id: 2, name: "Shoes", price: 999, image: "/shoes.jpg" },
    { id: 3, name: "Watch", price: 1999, image: "/watch.jpg" },
    { id: 4, name: "Bag", price: 799, image: "/bag.jpg" },
    { id: 5, name: "Cap", price: 299, image: "/cap.jpg" },
    { id: 6, name: "Jeans", price: 1299, image: "/jeans.jpg" },
  ]);
});

module.exports = router;