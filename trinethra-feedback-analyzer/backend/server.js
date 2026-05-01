
import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();

app.use(cors());
app.use(express.json({ limit: "5mb" }));

const rubric = JSON.parse(
  fs.readFileSync("../data/rubric.json", "utf-8")
);

function extractJSON(text) {
  try {
    return JSON.parse(text);
  } catch (e) {
    const match = text.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
    throw new Error("Could not parse model output");
  }
}

app.post("/analyze", async (req, res) => {
  try {
    const { transcript } = req.body;

    if (!transcript) {
      return res.status(400).json({ error: "Transcript required" });
    }

    const prompt = `
You are a psychology intern assistant for DeepThought.

Analyze the supervisor transcript.

IMPORTANT:
- Return ONLY valid JSON
- No markdown
- No explanation outside JSON

Rubric:
${JSON.stringify(rubric)}

Transcript:
${transcript}

Required JSON format:
{
  "score": {
    "value": number,
    "label": "",
    "band": "",
    "confidence": "low|medium|high",
    "justification": ""
  },
  "evidence": [
    {
      "quote": "",
      "signal": "positive|negative|neutral",
      "dimension": "",
      "interpretation": ""
    }
  ],
  "kpiMapping": [
    {
      "kpi": "",
      "evidence": "",
      "systemOrPersonal": "system|personal"
    }
  ],
  "gaps": [
    {
      "dimension": "",
      "detail": ""
    }
  ],
  "followUpQuestions": [
    {
      "question": "",
      "targetGap": "",
      "lookingFor": ""
    }
  ]
}
`;

    const ollamaResponse = await fetch(
      "http://localhost:11434/api/generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama3.2",
          prompt,
          stream: false
        })
      }
    );

    const data = await ollamaResponse.json();

    const parsed = extractJSON(data.response);

    res.json(parsed);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Analysis failed",
      details: err.message
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
