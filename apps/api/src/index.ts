import express from "express";
import dotenv from "dotenv";

import { connectMongoDB } from "./config/db.mongo";
import { connectPostgres } from "./config/db.postgres.prisma";
import { connectMySQL } from "./config/db.mysql";

dotenv.config();

const app = express();
app.use(express.json());

// Choose database by ENV toggle
if (process.env.DB === "mongo") connectMongoDB();
if (process.env.DB === "postgres") connectPostgres();
if (process.env.DB === "mysql") connectMySQL();

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
