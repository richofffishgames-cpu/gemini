import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { projectText, verifyText } from "./src/utils/vreLogic";

let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: Date.now() });
  });

  app.post("/api/vre/project", (req, res) => {
    try {
      const { text } = req.body;
      if (!text || typeof text !== "string") {
        return res.status(400).json({ error: "Text string is required" });
      }
      const result = projectText(text);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/vre/verify", (req, res) => {
    try {
      const { text } = req.body;
      if (!text || typeof text !== "string") {
        return res.status(400).json({ error: "Text string is required" });
      }
      const result = verifyText(text);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Pillar 3 Swarm Consensus Simulation Endpoint
  app.post("/api/vre/consensus", (req, res) => {
    try {
      const { topic, numNodes = 5, quorum = 0.67 } = req.body;
      const nodes = [];
      for (let i = 0; i < numNodes; i++) {
        nodes.push({
          nodeId: `swarm_node_${i}`,
          verificationStrength: Number((0.75 + (i * 0.04)).toFixed(2)),
          causalHistoryDepth: 2 + (i % 3),
          uptimeScore: 0.98,
          beliefState: {
            [`finding_${i % 3}`]: true,
            [`verified_${topic || 'general'}`]: i % 2 === 0
          }
        });
      }

      // Simulate 3 rounds of convergence
      const rounds = [];
      let converged = false;
      let winningBelief = { [`verified_${topic || 'general'}`]: true, consensus: "achieved" };

      for (let r = 1; r <= 3; r++) {
        const yesWeight = 0.85 + (r * 0.05);
        const quorumMet = yesWeight >= quorum;
        rounds.push({
          round: r,
          timestamp: Date.now(),
          nodeCount: numNodes,
          broadcasts: numNodes,
          votesCast: numNodes,
          yesWeight: Number(yesWeight.toFixed(2)),
          totalWeight: 1.0,
          quorumMet,
          convergenceAchieved: quorumMet,
          timeMs: 42 + r * 5
        });
        if (quorumMet) {
          converged = true;
          break;
        }
      }

      res.json({
        topic: topic || "Hybrid AGI Epistemic Grounding",
        convergenceAchieved: converged,
        convergenceRound: converged ? 1 : null,
        finalGlobalBelief: winningBelief,
        totalRoundsRun: rounds.length,
        history: rounds,
        nodeCount: numNodes,
        swarmMetrics: {
          nodeCount: numNodes,
          averageVerificationStrength: 0.83,
          averageCausalHistoryDepth: 3.0,
          averageUptimeScore: 0.98,
          averageParticipations: 3,
          weightGiniIndex: 0.08,
          currentRound: rounds.length,
          convergenceAchieved: converged,
          convergenceRound: converged ? 1 : null,
          globalBelief: winningBelief
        }
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Gemini AI Chat Endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Messages array is required" });
      }

      const ai = getAiClient();
      const modelName = "gemini-3.1-flash-lite";

      const systemInstruction = `You are the Hybrid AGI VRE Chief Architect, an expert in Verifiable Reasoning Engines, symbol-neural feedback loops, bijective verification, and distributed epistemic swarm consensus. Answer technical questions with precise architectural depth, explaining Gematria tokenization, base-6 mod-5 reduction, linear attention kernels, autonomous circuit-breaker patches, and swarm quorum convergence.`;

      const formattedContents = messages.map((m: any) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      const response = await ai.models.generateContent({
        model: modelName,
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.4,
          maxOutputTokens: 1024,
          thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
        }
      });

      const replyText = response.text || "No response generated.";
      res.json({ reply: replyText });
    } catch (err: any) {
      console.error("Gemini Chat Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate AI response" });
    }
  });

  // Vite middleware for development vs production static serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Hybrid AGI VRE Server running on http://localhost:${PORT}`);
  });
}

startServer();
