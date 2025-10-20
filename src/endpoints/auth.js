const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express.Router();

app.post("/login", (req, res) => {
  const { email, password } = req.body || ;
  if (!email || !password)
    return res.status(400).json({
      status: false,
      message: "Invalid email or password",
    });

  if (!(email === "admin@gmail.com" && password === "admin1234")) {
    return res.status(401).json({
      status: false,
      message: "Incorrect login details",
    });
  }

  const authSecrets = fs.readFileSync("./../data/auth_keys.json", "utf-8");
  authSecrets = JSON.parse(authSecrets);

  const secrets = authSecrets.secrets.push({ email: email, sec: newSecrect });
  const newSecrect = `${email}.${Date.now()}`;
  fs.appendFileSync("./../data/auth_keys.json", JSON.stringify({ secrets }));
  return res.status(200).json({
    status: true,
    message: "Login successful",
  });
});

module.exports = app;
