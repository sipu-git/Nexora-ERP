import "dotenv/config";

// Prisma migrations need a persistent connection. Keep the app's runtime
// DATABASE_URL free to use Supabase's transaction pooler (port 6543).
const migrationUrl = process.env.DIRECT_URL;

if (!migrationUrl) {
  throw new Error("DIRECT_URL must be set to a Supabase direct or session-pooler URL for Prisma migrations");
}

export default {
  schema: "shared/prisma",
  migrations: {
    path: "shared/prisma/migrations",
  },
  datasource: {
    url: migrationUrl,
  },
};
