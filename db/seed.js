import bcrypt from "bcrypt";
import db from "#db/client";

import { createPlaylist } from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { createTrack } from "#db/queries/tracks";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const password = await bcrypt.hash("password123", 10);

  const {
    rows: [user1],
  } = await db.query(
    `
    INSERT INTO users(username, password)
    VALUES($1, $2)
    RETURNING *
    `,
    ["user1", password]
  );

  const {
    rows: [user2],
  } = await db.query(
    `
    INSERT INTO users(username, password)
    VALUES($1, $2)
    RETURNING *
    `,
    ["user2", password]
  );

  for (let i = 1; i <= 20; i++) {
    await createTrack("Track " + i, i * 50000);
  }

  for (let i = 1; i <= 10; i++) {
    const ownerId = i <= 5 ? user1.id : user2.id;
    await createPlaylist(
      "Playlist " + i,
      "lorem ipsum playlist description",
      ownerId
    );
  }

  for (let playlistId = 1; playlistId <= 10; playlistId++) {
    for (let trackId = 1; trackId <= 5; trackId++) {
      await createPlaylistTrack(playlistId, trackId);
    }
  }
}