const path = require("path");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === "production";
const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: isProduction ? true : clientOrigin,
    credentials: true
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    ok: true,
    service: "nod3-studio-landing",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString()
  });
});

app.post("/api/leads", (req, res) => {
  const { name, company, whatsapp, industry, automationGoal } = req.body || {};

  if (!name || !company || !whatsapp || !industry || !automationGoal) {
    return res.status(400).json({
      ok: false,
      message: "Faltan campos requeridos."
    });
  }

  const lead = {
    name,
    company,
    whatsapp,
    industry,
    automationGoal,
    source: "landing-nod3",
    receivedAt: new Date().toISOString()
  };

  console.log("[NOD3_LEAD]", JSON.stringify(lead, null, 2));

  return res.status(201).json({
    ok: true,
    message: "Solicitud recibida. Pronto te contactaremos.",
    leadId: `lead_${Date.now()}`
  });
});

if (isProduction) {
  const clientDistPath = path.join(__dirname, "..", "client", "dist");
  app.use(express.static(clientDistPath));

  app.get(/^\/(?!api).*/, (req, res) => {
    res.sendFile(path.join(clientDistPath, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Nod3 Studio server running on port ${PORT}`);
});
