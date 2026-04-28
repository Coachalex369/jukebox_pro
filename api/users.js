import express from "express";
const router = express.Router();
export default router;

import requireBody from "#middleware/requireBody";
import { createUser, verifyUser } from "#db/queries/users";
import { createToken } from "#utils/jwt";

// POST /users/register
router.post("/register", requireBody(["username", "password"]), async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await createUser(username, password);
    const token = createToken({ id: user.id });

    res.status(201).send(token);
  } catch (err) {
    next(err);
  }
});

// POST /users/login
router.post("/login", requireBody(["username", "password"]), async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await verifyUser(username, password);
    if (!user) return res.status(401).send("Invalid credentials");

    const token = createToken({ id: user.id });
    res.send(token);
  } catch (err) {
    next(err);
  }
});