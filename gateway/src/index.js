// gateway/src/index.js
import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => res.send("Gateway running"));

// chat route
app.post("/message", async (req, res) => {
  const userText = req.body.text;

  // Send to the orchestrator (the AI brain)
  const response = await axios.post("http://localhost:5000/ask", {
    text: userText,
  });

  res.json({ reply: response.data.reply });
});

app.listen(4000, () => console.log("Gateway on port 4000"));
