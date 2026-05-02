import { Router } from "express";
import type { Request, Response } from "express";

const AI_SYS = `You are an expert ISL (Indian Sign Language) tutor. Help users learn ISL signs, grammar rules, and translate between ISL and Indian regional languages: Hindi, Punjabi, Tamil, Telugu, Bengali, Marathi. ISL grammar is SOV (Subject-Object-Verb), different from spoken Indian languages. Always be warm, encouraging, and practical. Use simple language. When teaching signs, describe: 1) Hand shape, 2) Movement, 3) Location. Always mention the Hindi and at least one regional language equivalent.`;

async function callGroq(messages: Array<{ role: string; content: string }>, system = AI_SYS) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error(
      "No API key found. Set GROQ_API_KEY in your .env file. " +
      "Get a FREE key at: https://console.groq.com/keys"
    );
  }

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: system },
        ...messages.map((m) => ({
          role: m.role === "assistant" ? "assistant" : "user",
          content: m.content,
        })),
      ],
      max_tokens: 1200,
      temperature: 0.7,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Groq API error ${res.status}: ${body.slice(0, 300)}`);
  }

  const data = (await res.json()) as {
    choices: Array<{ message: { content: string } }>;
  };

  return data.choices[0].message.content;
}

const router = Router();

router.post("/ai/chat", async (req: Request, res: Response) => {
  try {
    const { messages } = req.body as { messages: Array<{ role: string; content: string }> };
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "messages array required" });
      return;
    }
    const reply = await callGroq(messages);
    res.json({ reply });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ error: msg });
  }
});

router.post("/ai/translate", async (req: Request, res: Response) => {
  try {
    const { text, lang, direction } = req.body as {
      text: string;
      lang: string;
      direction: string;
    };
    if (!text || !lang || !direction) {
      res.status(400).json({ error: "text, lang, direction required" });
      return;
    }

    let prompt: string;
    if (direction === "text2isl") {
      prompt = `Convert this ${lang} sentence to Indian Sign Language (ISL).\nText: "${text}"\n\nPlease provide:\n1. ISL GLOSS (word-for-word in ISL order)\n2. HOW TO SIGN each key word (hand shape + movement)\n3. FACIAL EXPRESSIONS needed\n4. TIPS for a beginner\n\nKeep it practical and easy to follow.`;
    } else {
      prompt = `Convert this ISL (Indian Sign Language) description to ${lang}.\nISL Input: "${text}"\n\nPlease provide:\n1. The correct ${lang} sentence\n2. Brief explanation of ISL-to-${lang} grammar changes (SOV order etc.)\n3. Regional dialect note if applicable\n\nKeep it clear and practical.`;
    }

    const reply = await callGroq([{ role: "user", content: prompt }]);
    res.json({ reply });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ error: msg });
  }
});

export default router;
