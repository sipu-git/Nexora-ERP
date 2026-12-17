import "dotenv/config";

const migrationUrl = process.env.DIRECT_URL;

if (!migrationUrl) {
  throw new Error("DIRECT_URL must be set to a Supabase direct or session-pooler URL for Prisma migrations");
}

export default {
  schema: "./shared/prisma",
  migrations: {
    path: "shared/prisma/migrations",
  },
  datasource: {
    url: migrationUrl,
  },
};
