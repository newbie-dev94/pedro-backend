import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

// Create a PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
console.log("DATABASE_URL seen by db.js:", process.env.DATABASE_URL);

// Initialize Prisma Client with adapter
const prisma = new PrismaClient({
  adapter: new PrismaPg(pool),
  log:
    process.env.NODE_ENV === "development"
      ? ["query", "error", "warn"]
      : ["error"],
});

const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("✅ Connected to the database successfully!");
  } catch (error) {
    console.error("❌ Error connecting to the database:", error);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    await prisma.$disconnect();
    await pool.end(); // cleanly close pg pool
    console.log("🛑 Disconnected from the database successfully!");
  } catch (error) {
    console.error("❌ Error disconnecting from the database:", error);
  }
};

export { prisma, connectDB, disconnectDB };
