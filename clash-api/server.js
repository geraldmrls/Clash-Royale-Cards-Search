import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

// Load variables from .env
dotenv.config();

console.log("CR_TOKEN loaded:", process.env.CR_TOKEN ? "YES" : "NO");

const app = express();
app.use(cors());

// This endpoint will be called by your browser
app.get("/cards", async (req, res) => {
  try {
    // Call Clash Royale API from the server
    const response = await fetch(
      "https://api.clashroyale.com/v1/cards", 
      {
        headers: {
          Authorization: `Bearer ${process.env.CR_TOKEN}`
        }
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start the server
app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});

