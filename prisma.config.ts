import { defineConfig } from "prisma/config";
import * as dotenv from "dotenv";

// Load file .env agar terbaca oleh CLI
dotenv.config();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
});
