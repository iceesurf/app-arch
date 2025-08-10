const admin = require('firebase-admin');

exports.sessionLogout = (req, res) => {
  const sessionCookie = req.cookies.session || '';
  res.clearCookie('session');
  admin
    .auth()
    .verifySessionCookie(sessionCookie)
    .then((decodedClaims) => {
      return admin.auth().revokeRefreshTokens(decodedClaims.sub);
    })
    .then(() => {
      res.status(200).send({ status: 'success' });
    })
    .catch((error) => {
      res.status(401).send({ status: 'unauthorized' });
    });
};
