import express from "express";
const app = express();
export default app;

import morgan from "morgan";

import tracksRouter from "#api/tracks";
import playlistsRouter from "#api/playlists";
import usersRouter from "#api/users";

import getUserFromToken from "#middleware/getUserFromToken";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

/** 🔑 THIS MUST COME BEFORE ALL ROUTES */
app.use(getUserFromToken);

/** PUBLIC ROUTES */
app.use("/users", usersRouter);
app.use("/tracks", tracksRouter);

/** PROTECTED ROUTES */
app.use("/playlists", playlistsRouter);

/** DB ERROR HANDLER */
app.use((err, req, res, next) => {
  switch (err.code) {
    case "22P02":
      return res.status(400).send(err.message);
    case "23505":
    case "23503":
      return res.status(400).send(err.detail);
    default:
      next(err);
  }
});

/** FINAL ERROR HANDLER */
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong.");
});