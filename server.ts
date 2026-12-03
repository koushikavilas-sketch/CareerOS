import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function handleApiError(res: Response, err: unknown) {
  const message = err instanceof Error ? err.message : 'Unexpected server error';
  const statusMatch = message.match(/\b(400|401|403|404|429|500|503)\b/);
  const status = statusMatch ? Number(statusMatch[1]) : message.includes('GEMINI_API_KEY') ? 503 : 500;
  res.status(status).json({ error: message });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Block 8: AI Career Agent endpoint
  app.post('/api/agent', async (req: Request, res: Response) => {
    try {
      const { message, careerGraph } = req.body ?? {};
      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'A message is required.' });
        return;
      }

      const ai = getAiClient();
      const contextSummary = JSON.stringify(careerGraph ?? {});

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Student question: ${message}\n\nLive Career Graph state:\n${contextSummary}`,
        config: {
          systemInstruction:
            'You are the CareerOS Agent, an intelligent academic and career advisor for university software engineering and data students. ' +
            'Use the provided Live Career Graph state (active track, verified skills, readiness %, synced projects, missing skills, and next roadmap milestone) to give a concrete, encouraging, 2-4 sentence answer with zero fluff. ' +
            'Also recommend 1-2 relevant workspace tabs from: discover, roadmap, learn, build, opportunities, identity, jobs.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: 'Concise, actionable career guidance referencing the student Career Graph.',
              },
              suggestedTabs: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    tab: { type: Type.STRING },
                  },
                },
              },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({
        reply: parsed.reply ?? 'Review your next roadmap milestone to boost your readiness score.',
        actions: Array.isArray(parsed.suggestedTabs) ? parsed.suggestedTabs.slice(0, 2) : [],
      });
    } catch (err) {
      handleApiError(res, err);
    }
  });

  // Block 7: AI Mock Interview Evaluator endpoint
  app.post('/api/interview/evaluate', async (req: Request, res: Response) => {
    try {
      const { role, company, question, answer, projects } = req.body ?? {};
      if (!answer || typeof answer !== 'string' || answer.trim().length < 5) {
        res.status(400).json({ error: 'Please provide an interview answer to evaluate.' });
        return;
      }

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Role: ${role} at ${company}\nQuestion: ${question}\nCandidate Projects: ${JSON.stringify(projects ?? [])}\nCandidate Answer: ${answer}`,
        config: {
          systemInstruction:
            'You are a senior engineering interviewer evaluating an internship candidate. ' +
            'Score the answer from 1 to 10 (one decimal), provide a short hiring signal verdict, 2 specific strengths, 2 concrete technical improvements, and a crisp example upgrade tying back to their projects.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              verdict: { type: Type.STRING },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
              sampleUpgrade: { type: Type.STRING },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  // Block 4: AI GitHub Repo Audit & Case Study Generator endpoint
  app.post('/api/repo/audit', async (req: Request, res: Response) => {
    try {
      const { repoName, trackName, coreSkills, description } = req.body ?? {};
      if (!repoName || typeof repoName !== 'string') {
        res.status(400).json({ error: 'Repository name is required.' });
        return;
      }

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Repository: ${repoName}\nTarget Track: ${trackName}\nTrack Core Skills: ${JSON.stringify(coreSkills ?? [])}\nOptional Notes: ${description ?? 'Capstone engineering build'}`,
        config: {
          systemInstruction:
            'You are CareerOS Proof-of-Work Auditor. Based on the repository name and target track, generate a realistic, ATS-ready engineering project case study: ' +
            'a crisp project title, a 1-2 sentence technical architecture summary, a quantified impact bullet, and 3-4 verified skills chosen strictly from the Track Core Skills or standard web/AI stack.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              impact: { type: Type.STRING },
              skills: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CareerOS server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
