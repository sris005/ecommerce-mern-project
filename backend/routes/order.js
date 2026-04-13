const router = require("express").Router();
const Order = require("../models/Order");


router.post("/", async (req, res) => {
  const o = new Order(req.body);
  const saved = await o.save();
  res.json(saved);
});

module.exports = router;