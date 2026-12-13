const { createHash, randomBytes } = require("node:crypto");

function newSessionToken() {
  return randomBytes(32).toString("base64url");
}

function hashSessionToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

module.exports = { hashSessionToken, newSessionToken };
