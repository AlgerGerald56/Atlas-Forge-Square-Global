import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: AI Portfolio Advisor using Gemini
  app.post("/api/ai-advisor", async (req, res) => {
    try {
      const { depositAmount, investmentGoal, riskProfile, timeframeMonths } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;
      
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        // High quality fallback analysis
        const monthlyYieldEstimate = riskProfile === 'Aggressive' ? 15.5 : riskProfile === 'Balanced' ? 11.2 : 7.5;
        const projectedTotal = Math.round(depositAmount * Math.pow(1 + monthlyYieldEstimate/100, timeframeMonths));
        
        return res.json({
          success: true,
          source: 'simulated',
          summary: `Based on a ${riskProfile.toLowerCase()} strategy targeting ${investmentGoal || 'wealth accumulation'}, an allocation of $${depositAmount?.toLocaleString()} over ${timeframeMonths} months yields a projected capital accumulation of $${projectedTotal.toLocaleString()} (${monthlyYieldEstimate}% target monthly yield).`,
          recommendedAllocation: [
            { category: 'Blue-Chip Crypto (BTC/ETH)', percent: riskProfile === 'Aggressive' ? 45 : 30 },
            { category: 'Tokenized Real World Assets (Gold/RWA)', percent: 25 },
            { category: 'Global Tech Equities (NVDA/AAPL)', percent: riskProfile === 'Aggressive' ? 20 : 30 },
            { category: 'Hedged Delta-Neutral Vault', percent: 15 }
          ],
          recommendedPlan: depositAmount >= 250000 ? 'Sovereign Apex Syndicate' : depositAmount >= 50000 ? 'Private Wealth Circle' : depositAmount >= 10000 ? 'Global Growth Vault' : 'Starter Forge Tier',
          keyInsights: [
            `Capital Protection: Covered by 100% Reserve Guarantee Fund.`,
            `Yield Strategy: Arbitrage spread harvesting + systematic option collars.`,
            `Recommended Rebalancing: Monthly automated alignment.`
          ]
        });
      }

      // Live Gemini call
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are the Lead Investment Strategist at Atlas Forge Square (Smart Global Investing).
Analyze the following investor profile and construct a high-yield institutional asset allocation plan:
- Initial Capital Deposit: $${depositAmount}
- Primary Investment Goal: ${investmentGoal}
- Risk Tolerance Profile: ${riskProfile}
- Timeframe Duration: ${timeframeMonths} Months

Respond with JSON format matching:
{
  "summary": "2-3 concise sentences summarizing strategy and expected compound growth.",
  "recommendedAllocation": [
    {"category": "Asset Name", "percent": 40},
    {"category": "Asset Name", "percent": 30},
    {"category": "Asset Name", "percent": 20},
    {"category": "Asset Name", "percent": 10}
  ],
  "recommendedPlan": "One of: Starter Forge Tier | Global Growth Vault | Private Wealth Circle | Sovereign Apex Syndicate",
  "keyInsights": ["Point 1", "Point 2", "Point 3"]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const resultText = response.text || "";
      const parsedData = JSON.parse(resultText);

      return res.json({
        success: true,
        source: 'gemini',
        ...parsedData
      });

    } catch (error: any) {
      console.error("AI Advisor Error:", error);
      return res.status(500).json({
        success: false,
        error: "Failed to generate AI investment consultation.",
        details: error?.message || String(error)
      });
    }
  });

  // API Route: Live Market Quotes
  app.get("/api/market-quotes", (req, res) => {
    res.json({
      timestamp: new Date().toISOString(),
      status: "active"
    });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Atlas Forge Square Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
