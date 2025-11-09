const jwt = require("jsonwebtoken");

function tokenAuth(req, res, next) {
  try {
    const header = req.headers.authorization;
    // console.log(header);
    if (header) {
      const token = header.split(" ");
      const jwtToken = token[1];
      const decodedToken = jwt.verify(jwtToken, "secret");
      req.userId = decodedToken.userId;
      next();
    } else {
      res.status(401).send("Unauthorized");
    }
  } catch (err) {
    res.status(500).send("Server Error");
  }
}

module.exports = { tokenAuth };
