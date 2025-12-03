import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/api/ai", async (req, res) => {
  const { items, budget } = req.body;

  try {
    const prompt = `Kam këto produkte me çmimet e tyre: ${items
      .filter(i => i.name && i.price)
      .map(i => `${i.name}: ${i.price}`)
      .join(", ")}. 
Buxheti im është ${budget}€. Sugjero cilat produkte të hiq për të qëndruar brenda buxhetit dhe pse.`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 200
    });

    res.json({ message: response.choices[0].message.content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI Agent error" });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
