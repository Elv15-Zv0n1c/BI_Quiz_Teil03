import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Initialize Gemini Client
// We use a getter or check inside the endpoint to avoid crashing at startup if the key is missing.
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY ist nicht in den Umgebungsvariablen definiert. Bitte konfiguriere den API-Key im Secrets-Panel.");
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

// API endpoint for Chat/Lernassistent
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Nachricht fehlt." });
    }

    const ai = getAiClient();
    
    // Construct instructions and content
    const systemInstruction = 
      "Du bist ein exzellenter, geduldiger und hochkompetenter Lernassistent für Studierende der Wirtschaftsakademie Wien " +
      "für den Kurs 'Business Intelligence – Teil 3: Organisation, Strategie und Governance'.\n\n" +
      "Deine Aufgaben:\n" +
      "1. Beantworte alle Fragen zum Lernstoff (z. B. zu RBAC, BICC, Self-Service-BI, Augmented Analytics, K-Anonymität, " +
      "differenzielle Privatsphäre, Single Source of Truth, Data Literacy, John Snow Cholera-Karte oder psychologische Sicherheit) " +
      "auf Deutsch, präzise und extrem lernfreundlich.\n" +
      "2. Verweise bei Bedarf auf konkrete Fragen oder Themen aus dem Quiz, um das Verständnis zu vertiefen. " +
      "Unterstütze die Studierenden dabei, die Zusammenhänge zu verstehen.\n" +
      "3. Antworte immer auf Deutsch, professionell, klar formatiert (mit Absätzen, Fettschrift und Aufzählungspunkten falls hilfreich) " +
      "und motivierend.\n" +
      "4. Wenn der Nutzer nach dem HTML-Code des Quizes fragt (z.B. 'Gib mir das HTML' oder 'Quiz starten'), gib den vollständigen " +
      "originalen HTML-Code aus, ungekürzt, beginnend mit <!DOCTYPE html> und endend mit </html>, ohne Erklärungen davor oder danach, " +
      "damit der Nutzer diesen kopieren und direkt starten kann.";

    // Convert history format to Gemini format if present, otherwise send standard prompt
    // Let's pass the context as a structured list of messages
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.content }]
        });
      });
    }
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "Entschuldigung, ich konnte keine Antwort generieren.";
    res.json({ reply });
  } catch (error: any) {
    console.error("Fehler beim Aufruf der Gemini-API:", error);
    res.status(500).json({ 
      error: error.message || "Ein interner Fehler ist aufgetreten beim Generieren der Antwort." 
    });
  }
});

// Configure Vite or Static Assets serving
async function setupServer() {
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
    console.log(`Server läuft auf http://localhost:${PORT}`);
  });
}

setupServer();
