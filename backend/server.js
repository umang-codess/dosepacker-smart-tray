import express from "express";
import cors from "cors";
import "dotenv/config";
import { lookupMedicine } from "./fda.js";

const app = express();
const PORT = process.env.PORT || 5000;
// Allow the local Vite frontend, not every website, to call this server.
app.use(cors({ origin: "http://localhost:5173" }));

app.get("/api/medicine", async (req, res) => {
  const name = typeof req.query.name === "string" ? req.query.name.trim() : "";
  // Exclude FDA query operators; user input should be a medicine name only.
  if (!/^[a-zA-Z0-9][a-zA-Z0-9 .'-]{1,79}$/.test(name)) {
    return res.status(400).json({ error: "Enter 2–80 letters, numbers or spaces." });
  }
  try {
    // An empty key uses OpenFDA's public, lower-limit access.
    const results = await lookupMedicine(name, process.env.OPENFDA_API_KEY || "");
    return res.json({ results });
  } catch {
    return res.status(502).json({ error: "OpenFDA unavailable. Please try again." });
  }
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
