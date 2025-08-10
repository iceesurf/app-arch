
const admin = require("firebase-admin");

async function sessionLogin(request, response) {
  const { idToken } = request.body;

  if (!idToken) {
    return response.status(400).send({ error: "ID token is required." });
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const expiresIn = 60 * 60 * 24 * 14 * 1000; // 14 days in milliseconds
    const sessionCookie = await admin.auth().createSessionCookie(idToken, { expiresIn });
    
    const options = { maxAge: expiresIn, httpOnly: true, secure: true, sameSite: 'Strict' };
    response.cookie('session', sessionCookie, options);
    return response.status(200).send({ status: "success" });
  } catch (error) {
    return response.status(401).send({ error: "Unauthorized", message: error.message });
  }
}

module.exports = { sessionLogin };
