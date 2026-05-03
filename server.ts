import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import axios from "axios";
import dotenv from "dotenv";
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  /**
   * Verified Paystack Payment Reference
   * Using secret key from environment variables (Server-side only)
   */
  app.post("/api/payments/verify", async (req, res) => {
    const { reference } = req.body;
    
    const secretKey = process.env.PAYSTACK_SECRET_KEY;
    if (!secretKey || secretKey === "sk_test_...") {
      return res.status(500).json({ 
        error: "PAYSTACK_SECRET_KEY not configured. Please add it to your environment secrets." 
      });
    }

    if (!reference) {
      return res.status(400).json({ error: "Reference missing" });
    }

    try {
      console.log(`Verifying Paystack payment: ${reference}`);
      const response = await axios.get(
        `https://api.paystack.co/transaction/verify/${reference}`,
        {
          headers: {
            Authorization: `Bearer ${secretKey}`,
          },
        }
      );

      if (response.data.status && response.data.data.status === "success") {
        res.json({ 
          success: true, 
          data: response.data.data 
        });
      } else {
        res.status(400).json({ 
          success: false, 
          message: "Payment verification failed or status not success",
          details: response.data.data
        });
      }
    } catch (error: any) {
      console.error("Paystack verification error:", error.response?.data || error.message);
      res.status(500).json({ 
        success: false,
        error: "Internal server error during verification",
        details: error.response?.data || error.message
      });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
