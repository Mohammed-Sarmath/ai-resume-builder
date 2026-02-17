import express from "express";
import OpenAI from "openai";

const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_KEY });

router.post("/", async (req, res) => {
  const { name, job, skills, experience, education, jd } = req.body;

  const prompt = `
Create an ATS-optimized resume and cover letter.

Name: ${name}
Job Title: ${job}
Skills: ${skills}
Experience: ${experience}
Education: ${education}

Job Description:
${jd}
`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }]
  });

  res.json({
    resume: completion.choices[0].message.content,
    cover: completion.choices[0].message.content
  });
});

export default router;
