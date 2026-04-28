import { getUserById } from "#db/queries/users";
import { verifyToken } from "#utils/jwt";

export default async function getUserFromToken(req, res, next) {
  try {
    const auth = req.headers.authorization;

    if (!auth || !auth.startsWith("Bearer ")) {
      return next();
    }

    const token = auth.split(" ")[1];

    const payload = verifyToken(token);

    const user = await getUserById(payload.id);

    if (user) {
      req.user = user;
    }

    next();
  } catch (err) {
    next(); // DO NOT SEND 401 HERE
  }
}