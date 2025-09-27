const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Simple rules
const rules = {
  "fever": "Monitor temperature, drink fluids, and rest.",
  "cough": "Stay hydrated, use warm fluids. If persistent, see a doctor.",
  "chest pain": "⚠️ Seek immediate medical help.",
  "headache": "Rest in a quiet place, stay hydrated. If severe, consult a doctor.",
  "nausea": "Eat light foods, drink water, and rest."
};

app.post("/check", (req, res) => {
  const symptoms = req.body.symptoms.map(s => s.toLowerCase().trim());
  let suggestions = [];

  symptoms.forEach(symptom => {
    if (rules[symptom]) {
      suggestions.push(rules[symptom]);
    }
  });

  if (suggestions.length === 0) {
    suggestions.push("No direct match found. Please consult a doctor.");
  }

  res.json({ suggestions });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});