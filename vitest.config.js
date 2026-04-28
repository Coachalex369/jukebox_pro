import { defineConfig } from "vitest/config";
import dotenv from "dotenv";

dotenv.config(); // <-- THIS is the missing piece

export default defineConfig({
  test: {
    environment: "node",
  },
});