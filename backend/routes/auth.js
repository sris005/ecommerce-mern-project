const express = require("express");
const router = express.Router();

let users = [];

router.post("/signup", (req, res) => {
  users.push(req.body);
  res.json({ msg: "Signup success" });
});

router.post("/login", (req, res) => {
  const user = users.find(
    u => u.email === req.body.email && u.password === req.body.password
  );

  if (!user) return res.status(400).json({ msg: "Invalid" });

  res.json({ token: "123" });
});

module.exports = router;