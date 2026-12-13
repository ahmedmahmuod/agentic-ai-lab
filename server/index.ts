import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors({ origin: "http://localhost:4200" }));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.listen(3001, () => console.log("server on http://localhost:3001"));