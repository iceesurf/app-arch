const functions = require("firebase-functions");
const logger = require("firebase-functions/logger");
const express = require("express");
const cors = require("cors");
const admin = require("firebase-admin");

admin.initializeApp();

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

app.get("/api/hello", (request, response) => {
  response.send("Hello World!");
});

const { newContact } = require("./src/home/new-contact");
const { registerUser } = require("./src/auth/register-user");
app.post("/api/new-contact", newContact);

exports.registerUser = registerUser;

// app.all('*', (req, res) => {
//   console.log(`DEBUG: req.path = ${req.path}, req.originalUrl = ${req.originalUrl}`);
//   res.status(404).send(`Cannot ${req.method} ${req.originalUrl}`);
// });

exports.api = functions.https.onRequest(
  {
    invoker: "public",
  },
  app
);
