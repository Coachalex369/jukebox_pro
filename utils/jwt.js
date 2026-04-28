import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secret";

/** Creates a token */
export function createToken(payload) {
  return jwt.sign(payload, SECRET);
}

/** Verifies a token */
export function verifyToken(token) {
  return jwt.verify(token, SECRET);
}