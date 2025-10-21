const express = require("express");
const fs = require("fs");
const path = require("path");
const isAuthenticated = require("./../middleware/authSecurity");
const app = express.Router();
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/jwt-verify");

app.post("/login", (req, res) => {
  const { email, password } = req.body || {
    email: undefined,
    password: undefined,
  };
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

  if (fs.existsSync("./../data/auth_keys.json")) {
    fs.writeFileSync(
      __dirname + "/../data/auth_keys.json",
      JSON.stringify({ secrets: [] })
    );
  }
  let authSecrets = fs.readFileSync(
    __dirname + "/../data/auth_keys.json",
    "utf-8"
  );
  if (!authSecrets) {
    authSecrets = {};
  } else {
    authSecrets = JSON.parse(authSecrets);
  }
  const newSecret = `${email}.${Date.now()}`;

  if (!Array.isArray(authSecrets?.secrets)) {
    authSecrets.secrets = [];
  }

  authSecrets.secrets.push({ email: email, sec: newSecret });

  fs.writeFileSync(
    __dirname + "/../data/auth_keys.json",
    JSON.stringify({ secrets: authSecrets.secrets })
  );
  console.log(newSecret, authSecrets.secrets);
  return res.status(200).json({
    status: true,
    message: "Login successful",
    data: {
      email,
      access_secrets: newSecret,
    },
  });
});

app.post("/jwt-login", (req, res) => {
  const { email, password } = req.body || {
    email: undefined,
    password: undefined,
  };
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
  const JWT_HASH_SECRET = process.env.JWT_HASH_SECRET;

  token = jwt.sign(
    { email, role: "student", sch: "Appclickk-009" },
    JWT_HASH_SECRET
  );

  return res.json({
    message: "Login Successful",
    email,
    token,
  });
});

app.get("/me", isAuthenticated, (req, res) => {
  return res.json({
    message: "You are active",
    data: {
      email: req.user_email,
    },
  });
});

app.get("/jwt-me", authMiddleware, (req, res) => {
  return res.json({
    message: "User Token is valid and active",
    data: req.user,
  });
});

module.exports = app;
