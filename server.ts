import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for JSON parsing
  app.use(express.json());

  // Initialize Gemini Client Lazily/Safely
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is required");
      }
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // AI SQL Tutor/Coaching API
  app.post("/api/sql-tutor", async (req: express.Request, res: express.Response): Promise<any> => {
    try {
      const { problem, schema, currentQuery, queryError, requestType } = req.body;

      if (!problem || !requestType) {
        return res.status(400).json({ error: "Missing required fields: problem and requestType" });
      }

      const ai = getGeminiClient();

      let systemInstruction = `You are an elite SQL Placement Coach and Database Engineering Tutor helping a university student prepare for technical interviews at companies like Google, Meta, and J.P. Morgan. 
Your goal is to guide the student to learn and solve the SQL problem without giving away the direct full SQL answer immediately, especially for hints. 

When formatting your answer:
- Use clean Markdown.
- Add structure with scannable bullet points.
- Highlight keywords in bold.
- Use mono spacing for SQL commands and column names.
- Keep the tone encouraging, technical, professional, and clear.`;

      let userPrompt = "";

      if (requestType === "hint") {
        userPrompt = `The student is working on the following SQL Placement Problem:
Problem Title: "${problem.title}"
Category: "${problem.category}"
Difficulty: "${problem.difficulty}"
Problem Description: "${problem.description}"

The database schema is:
${JSON.stringify(schema, null, 2)}

Provide a conceptual hint that points them in the right direction (e.g. which JOIN to use, how to structure the GROUP BY, or when a HAVING clause is needed), but DO NOT write the final full SQL query for them. Help them think through the problem logically. Give 2-3 step-by-step conceptual hints.`;
      } else if (requestType === "explain_error") {
        userPrompt = `The student is working on the following SQL Placement Problem:
Problem Title: "${problem.title}"
Problem Description: "${problem.description}"

The database schema is:
${JSON.stringify(schema, null, 2)}

The student tried to run the following query:
\`\`\`sql
${currentQuery}
\`\`\`

And got this execution error:
"${queryError}"

Please analyze their query, identify the syntactic or logical bug, and explain:
1. What went wrong in clear, simple terms.
2. The core concept behind the mistake (e.g., using GROUP BY columns incorrectly, incorrect JOIN keys, or ordering issues).
3. How they can fix it conceptually (suggest the code correction structurally or explain the correct keyword, but try not to just print the exact final correct query, guide them to write it).`;
      } else if (requestType === "optimize") {
        userPrompt = `The student has successfully solved the SQL Placement Problem!
Problem Title: "${problem.title}"
Problem Description: "${problem.description}"

Their correct SQL query was:
\`\`\`sql
${currentQuery}
\`\`\`

Analyze their query and provide:
1. An encouraging "Well Done" message confirming their logic.
2. An explanation of how this query works conceptually (e.g., execution order: FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY).
3. Any performance optimization or best practices tips:
   - For example, if they used a nested subquery, explain how they could write it with a Common Table Expression (CTE) and why that improves readability.
   - Talk about indexing tips for columns in the WHERE or JOIN clauses for this specific schema.
   - Discuss SQL standard compliance or alternative approaches (e.g., window functions vs GROUP BY).`;
      } else {
        return res.status(400).json({ error: "Invalid requestType. Must be 'hint', 'explain_error', or 'optimize'" });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      const textOutput = response.text || "Sorry, I could not generate a response at this time.";
      res.json({ output: textOutput });

    } catch (err: any) {
      console.error("Gemini API Error:", err);
      res.status(500).json({ 
        error: "Failed to connect to the SQL AI Coach. Please make sure your GEMINI_API_KEY is configured in Settings > Secrets.",
        details: err.message 
      });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: express.Request, res: express.Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SQL Trainer] Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
