import express from "express";
import { processMessage } from "../../application/services/processMessage";
import { save } from "../../infrastructure/mockDb";

const app = express();
app.use(express.json());

app.post("/process", (req, res) => {
  try {
    const result = processMessage(req.body.message);
    save(result);
    res.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(400).json({ error: message });
  }
});

export default app;