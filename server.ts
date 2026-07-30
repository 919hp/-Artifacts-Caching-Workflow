import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { INITIAL_PHONES } from './src/data/mockPhones';
import { PriceAlert, AIAdviceResponse } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory price alerts database
let priceAlerts: PriceAlert[] = [
  {
    id: 'alert-1',
    phoneId: 'iphone-16-pro-max',
    phoneName: 'Apple iPhone 16 Pro Max',
    imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800',
    variant: '256GB',
    targetPrice: 999,
    currentPrice: 1049,
    currency: 'USD',
    email: 'techbuyer@example.com',
    createdAt: '2025-07-20',
    triggered: false,
  },
  {
    id: 'alert-2',
    phoneId: 'samsung-s25-ultra',
    phoneName: 'Samsung Galaxy S25 Ultra',
    imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=800',
    variant: '256GB',
    targetPrice: 950,
    currentPrice: 999,
    currency: 'USD',
    email: 'user@example.com',
    createdAt: '2025-07-22',
    triggered: false,
  },
];

// Initialize Gemini Client
const getGeminiAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// REST API Endpoints

// GET /api/phones - Fetch all tracked phones
app.get('/api/phones', (req, res) => {
  const { brand, dealTag, query, sort } = req.query;

  let result = [...INITIAL_PHONES];

  if (brand && typeof brand === 'string') {
    const brandList = brand.split(',').map((b) => b.toLowerCase());
    result = result.filter((p) => brandList.includes(p.brand.toLowerCase()));
  }

  if (dealTag && typeof dealTag === 'string' && dealTag !== 'all') {
    if (dealTag === 'allTimeLow') {
      result = result.filter((p) => p.status === 'All-Time Low');
    } else if (dealTag === 'hotDrop') {
      result = result.filter((p) => p.priceDropPercentage >= 15);
    } else if (dealTag === 'under500') {
      result = result.filter((p) => p.currentLowestPrice <= 500);
    } else if (dealTag === 'flagships') {
      result = result.filter((p) => p.msrp >= 800);
    }
  }

  if (query && typeof query === 'string') {
    const q = query.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.specs.processor.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (sort === 'priceDrop') {
    result.sort((a, b) => b.priceDropPercentage - a.priceDropPercentage);
  } else if (sort === 'priceAsc') {
    result.sort((a, b) => a.currentLowestPrice - b.currentLowestPrice);
  } else if (sort === 'priceDesc') {
    result.sort((a, b) => b.currentLowestPrice - a.currentLowestPrice);
  } else if (sort === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  } else if (sort === 'newest') {
    result.sort((a, b) => b.specs.releaseYear - a.specs.releaseYear);
  }

  res.json(result);
});

// GET /api/phones/:id
app.get('/api/phones/:id', (req, res) => {
  const phone = INITIAL_PHONES.find((p) => p.id === req.params.id);
  if (!phone) {
    return res.status(404).json({ error: 'Phone not found' });
  }
  res.json(phone);
});

// GET /api/alerts
app.get('/api/alerts', (req, res) => {
  res.json(priceAlerts);
});

// POST /api/alerts - Set price drop notification
app.post('/api/alerts', (req, res) => {
  const { phoneId, phoneName, imageUrl, variant, targetPrice, currentPrice, currency, email } = req.body;

  if (!phoneId || !targetPrice || !email) {
    return res.status(400).json({ error: 'Missing required alert fields' });
  }

  const newAlert: PriceAlert = {
    id: `alert-${Date.now()}`,
    phoneId,
    phoneName: phoneName || 'Smartphone',
    imageUrl: imageUrl || '',
    variant: variant || 'Default',
    targetPrice: Number(targetPrice),
    currentPrice: Number(currentPrice) || Number(targetPrice),
    currency: currency || 'USD',
    email,
    createdAt: new Date().toISOString().split('T')[0],
    triggered: Number(currentPrice) <= Number(targetPrice),
  };

  priceAlerts.unshift(newAlert);
  res.status(201).json(newAlert);
});

// DELETE /api/alerts/:id
app.delete('/api/alerts/:id', (req, res) => {
  priceAlerts = priceAlerts.filter((a) => a.id !== req.params.id);
  res.json({ success: true });
});

// POST /api/ai-advisor - Gemini 3.6 Flash deal analysis
app.post('/api/ai-advisor', async (req, res) => {
  const { phoneName, currentPrice, msrp, brand, specs, userQuestion } = req.body;

  const ai = getGeminiAI();

  if (!ai) {
    // Fallback analytical response if API key is not configured yet
    const discount = Math.round(((msrp - currentPrice) / msrp) * 100);
    const mockAdvice: AIAdviceResponse = {
      verdict: discount >= 20 ? 'Buy Now' : discount >= 10 ? 'Wait' : 'Consider Alternative',
      dealRating: Math.min(10, Math.max(5, Math.round(discount / 3) + 4)),
      summary: `The ${phoneName} is currently available at $${currentPrice}, down ${discount}% from its $${msrp} original MSRP.`,
      reasons: [
        `Price is ${discount}% lower than the official retail MSRP.`,
        `Historical price trend indicates steady price drops over the last 60 days.`,
        `Upcoming flagship cycles usually trigger further 5-10% price cuts in late Q3.`,
      ],
      predictedNextPriceDrop: 'Expected around major holiday sales / Black Friday ($40-$80 lower).',
      recommendedAlternatives: [
        { name: 'Google Pixel 9 Pro XL', price: 799, reason: 'Great camera value at a lower price point' },
        { name: 'OnePlus 13', price: 729, reason: 'Top-tier Snapdragon 8 Elite speed with fast 100W charging' },
      ],
    };
    return res.json(mockAdvice);
  }

  try {
    const prompt = `
You are an expert tech smartphone market analyst and price tracking advisor.
Analyze this deal for the user:
Smartphone: ${phoneName} (${brand})
Current Lowest Price: $${currentPrice}
Original MSRP: $${msrp}
Key Specs: ${JSON.stringify(specs || {})}
User Specific Question/Context: "${userQuestion || 'Is this phone worth buying right now at this price?'}"

Evaluate the deal value, market lifecycle, competitor alternatives, and price forecast. Return a valid JSON matching this schema:
{
  "verdict": "Buy Now" | "Wait" | "Consider Alternative",
  "dealRating": number (1 to 10),
  "summary": "Short 2-3 sentence executive recommendation",
  "reasons": ["Bullet reason 1", "Bullet reason 2", "Bullet reason 3"],
  "predictedNextPriceDrop": "Forecast date or event when price will drop further",
  "recommendedAlternatives": [
    { "name": "Phone Name", "price": number, "reason": "Why it might be better value" }
  ]
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verdict: { type: Type.STRING },
            dealRating: { type: Type.NUMBER },
            summary: { type: Type.STRING },
            reasons: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            predictedNextPriceDrop: { type: Type.STRING },
            recommendedAlternatives: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  price: { type: Type.NUMBER },
                  reason: { type: Type.STRING },
                },
              },
            },
          },
        },
      },
    });

    const resultText = response.text;
    if (resultText) {
      const parsed = JSON.parse(resultText);
      return res.json(parsed);
    }

    throw new Error('Empty response from AI');
  } catch (error) {
    console.error('Error generating AI advice:', error);
    res.status(500).json({ error: 'Failed to generate AI deal advice' });
  }
});

// Vite middleware & production setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Phone Price Tracker Server running on http://localhost:${PORT}`);
  });
}

startServer();
