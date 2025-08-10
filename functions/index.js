const functions = require("firebase-functions");
const logger = require("firebase-functions/logger");
const express = require("express");
const cors = require("cors");
const admin = require("firebase-admin");
const cookieParser = require("cookie-parser");

admin.initializeApp();

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/api/hello", (request, response) => {
  response.send("Hello World!");
});

const { newContact } = require("./src/home/new-contact");
const { registerUser } = require("./src/auth/register-user");
const { sessionLogin } = require("./src/auth/session-login");
const { sessionLogout } = require("./src/auth/session-logout");
const { checkSession } = require("./src/auth/check-session");
app.post("/api/new-contact", newContact);
app.post("/api/session-login", sessionLogin);
app.post("/api/session-logout", sessionLogout);
app.get("/api/check-session", checkSession);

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
