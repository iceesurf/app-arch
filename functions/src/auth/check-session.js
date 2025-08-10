const admin = require('firebase-admin');

exports.checkSession = async (req, res) => {
  const sessionCookie = req.cookies.session || '';

  try {
    const decodedClaims = await admin.auth().verifySessionCookie(sessionCookie, true /** checkRevoked */);
    const user = await admin.auth().getUser(decodedClaims.uid);
    
    res.status(200).send({ 
      isAuthenticated: true, 
      user: { 
        uid: user.uid,
        email: user.email,
        displayName: user.displayName 
      } 
    });
  } catch (error) {
    res.status(401).send({ isAuthenticated: false });
  }
};
