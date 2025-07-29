const functions = require("firebase-functions");
const logger = require("firebase-functions/logger");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

app.get("/hello", (request, response) => {
  response.send("Hello World!");
});

const { newContact } = require("./src/home/new-contact");
app.post("/new-contact", newContact);

exports.api = functions.https.onRequest(app);
