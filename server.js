// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import OpenAI from "openai";

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY
// });

// app.post("/chat", async (req, res) => {
//   try {
//     const { message } = req.body;

//     const response = await openai.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         { role: "system", content: "You are a helpful car service assistant for AutoVera." },
//         { role: "user", content: message }
//       ]
//     });

//     res.json({ reply: response.choices[0].message.content });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ reply: "Bot is working 🚀" });
//   }
// });

// const PORT = 5001;

// app.listen(PORT, () => {
//   console.log(`✅ Backend running on http://localhost:${PORT}`);
// });
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

// ✅ Allow frontend domain later (safe for now)
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// ✅ Health check (important for Render)
app.get("/", (req, res) => {
  res.send("AutoVera Backend is running 🚀");
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ reply: "Message is required" });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a helpful car inspection assistant for AutoVera."
        },
        {
          role: "user",
          content: message
        }
      ]
    });

    res.json({
      reply: response.choices[0].message.content
    });
  } catch (error) {
    console.error("OpenAI Error:", error.message);
    res.status(500).json({
      reply: "Server error. Please try again."
    });
  }
});

// ✅ IMPORTANT FOR DEPLOYMENT
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`✅ Backend running on port http://localhost:${PORT}`);
});
