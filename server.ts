import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Path to settings persistence file
const SETTINGS_PATH = path.join(process.cwd(), 'settings.json');
const SHARED_DIR = path.join(process.cwd(), 'shared_data');

if (!fs.existsSync(SHARED_DIR)) {
  fs.mkdirSync(SHARED_DIR, { recursive: true });
}

// Memory cache for payment settings with defaults
let paymentSettings = {
  bypassEmails: ['newmukeshmobile@gmail.com', 'admin@freebiodatamaker.com'],
  globalPaymentWallEnabled: true,
  recipientUpiId: 'newmukeshmobile@ybl',
  recipientName: 'Mukesh Kumar',
  customPaymentInstructions: 'Please scan the QR code using GPay, PhonePe, Paytm, or BHIM to pay ₹99. After completing the payment, click "Confirm Payment" below to immediately activate your Lifetime Pro status!'
};

// Load settings from disk on startup
const loadPaymentSettings = () => {
  try {
    if (fs.existsSync(SETTINGS_PATH)) {
      const data = fs.readFileSync(SETTINGS_PATH, 'utf8');
      const parsed = JSON.parse(data);
      // Merge defaults for newer configurations
      paymentSettings = {
        ...paymentSettings,
        ...parsed
      };
      console.log('Successfully loaded payment settings from settings.json:', paymentSettings);
    } else {
      // Save default settings
      fs.writeFileSync(SETTINGS_PATH, JSON.stringify(paymentSettings, null, 2), 'utf8');
      console.log('Created default settings.json file.');
    }
  } catch (error) {
    console.error('Error reading/writing payment settings file:', error);
  }
};

loadPaymentSettings();

// Endpoint to fetch payment configuration
app.get('/api/payment-settings', (req, res) => {
  res.json(paymentSettings);
});

// Endpoint to update payment configuration
app.post('/api/payment-settings', (req, res) => {
  try {
    const { bypassEmails, globalPaymentWallEnabled, recipientUpiId, recipientName, customPaymentInstructions } = req.body;
    if (Array.isArray(bypassEmails)) {
      paymentSettings.bypassEmails = bypassEmails.map(email => email.trim().toLowerCase());
    }
    if (typeof globalPaymentWallEnabled === 'boolean') {
      paymentSettings.globalPaymentWallEnabled = globalPaymentWallEnabled;
    }
    if (typeof recipientUpiId === 'string') {
      paymentSettings.recipientUpiId = recipientUpiId.trim();
    }
    if (typeof recipientName === 'string') {
      paymentSettings.recipientName = recipientName.trim();
    }
    if (typeof customPaymentInstructions === 'string') {
      paymentSettings.customPaymentInstructions = customPaymentInstructions;
    }
    
    // Persist to file
    fs.writeFileSync(SETTINGS_PATH, JSON.stringify(paymentSettings, null, 2), 'utf8');
    console.log('Saved payment settings:', paymentSettings);
    res.json({ success: true, settings: paymentSettings });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to save payment settings.' });
  }
});

// Endpoint to check if payment is required for a user profile
app.post('/api/check-payment-status', (req, res) => {
  try {
    const { email, profileCount = 0 } = req.body;
    
    // 1. If global payment wall is disabled, it is completely free for everyone
    if (!paymentSettings.globalPaymentWallEnabled) {
      return res.json({ paymentRequired: false, reason: 'Global paywall is disabled' });
    }

    // 2. If user email is whitelisted, they get all premium features free
    const normalizedEmail = email ? email.trim().toLowerCase() : '';
    if (normalizedEmail && paymentSettings.bypassEmails.includes(normalizedEmail)) {
      return res.json({ paymentRequired: false, reason: 'Gmail ID is whitelisted (Free VIP)' });
    }

    // 3. 1st Part Free, 2nd Part Paid (Part 1 Free, subsequent Paid)
    // If they have 0 or 1 profile in their records, we allow it for free
    if (profileCount <= 1) {
      return res.json({ paymentRequired: false, reason: 'First profile creation/download is 100% Free' });
    }

    // Otherwise, payment is required for the second/subsequent profiles
    res.json({ paymentRequired: true, reason: 'Part 2 Payment required for 2nd or subsequent profiles' });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to evaluate payment requirements.' });
  }
});

// Endpoint to save a shared biodata
app.post('/api/share-biodata', (req, res) => {
  try {
    const biodata = req.body;
    if (!biodata || !biodata.personal || !biodata.personal.fullName) {
      return res.status(400).json({ error: 'Invalid biodata payload' });
    }

    // Generate a random ID (e.g. 8 chars)
    const shareId = Math.random().toString(36).substring(2, 10).toUpperCase();
    const filePath = path.join(SHARED_DIR, `${shareId}.json`);

    fs.writeFileSync(filePath, JSON.stringify(biodata, null, 2), 'utf8');
    console.log(`Saved shared biodata with shareId: ${shareId}`);
    res.json({ success: true, shareId });
  } catch (err: any) {
    console.error('Error sharing biodata:', err);
    res.status(500).json({ error: err.message || 'Failed to save shared biodata' });
  }
});

// Endpoint to retrieve a shared biodata
app.get('/api/share-biodata/:id', (req, res) => {
  try {
    const shareId = req.params.id.toUpperCase();
    const filePath = path.join(SHARED_DIR, `${shareId}.json`);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'Shared biodata not found' });
    }

    const data = fs.readFileSync(filePath, 'utf8');
    const biodata = JSON.parse(data);
    res.json({ success: true, biodata });
  } catch (err: any) {
    console.error('Error fetching shared biodata:', err);
    res.status(500).json({ error: err.message || 'Failed to retrieve shared biodata' });
  }
});

// Proxy endpoint to load external images CORS-safely
app.get('/api/proxy-image', async (req, res) => {
  try {
    const imageUrl = req.query.url as string;
    if (!imageUrl) {
      return res.status(400).send('URL query parameter is required');
    }

    // Standard global fetch in Node 18+
    const response = await fetch(imageUrl);
    if (!response.ok) {
      return res.status(response.status).send(`Failed to fetch image: ${response.statusText}`);
    }

    const contentType = response.headers.get('content-type');
    if (contentType) {
      res.setHeader('Content-Type', contentType);
    }
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for 1 day

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    res.send(buffer);
  } catch (err: any) {
    console.error('Image proxy error:', err);
    res.status(500).send('Failed to proxy image');
  }
});

// API Endpoint for generating AI "About Me" or Resume Objective with language variations
app.post('/api/generate-bio', async (req, res) => {
  try {
    const { 
      fullName, 
      type, 
      qualification, 
      occupation, 
      hobbies = [], 
      familyDetails = {}, 
      style = 'modern', // 'traditional', 'modern', 'professional', 'poetic'
      customPrompt = '',
      writingLanguage = 'en' // 'en', 'hi', 'hinglish'
    } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(400).json({ 
        error: 'Gemini API Key is not configured. Please add GEMINI_API_KEY in the Secrets panel.' 
      });
    }

    const ai = new GoogleGenAI({ 
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    let prompt = '';
    if (type === 'matrimonial') {
      prompt = `Create a beautiful, polite, and elegant "About Me" section for a matrimonial biodata.
Name: ${fullName || 'N/A'}
Education: ${qualification || 'N/A'}
Occupation: ${occupation || 'N/A'}
Hobbies: ${hobbies.join(', ') || 'N/A'}
Family Background: Father is ${familyDetails.fathersOccupation || 'N/A'}, Mother is ${familyDetails.mothersOccupation || 'N/A'}.
Writing Style preference: ${style} (e.g., traditional, respectful, modern, balanced, poetic).
Extra user notes: ${customPrompt || 'None'}.`;
    } else {
      prompt = `Create a professional and compelling Resume Objective or Summary for a job application.
Name: ${fullName || 'N/A'}
Education/Degree: ${qualification || 'N/A'}
Target Role / Current Profession: ${occupation || 'N/A'}
Skills/Interests: ${hobbies.join(', ') || 'N/A'}
Extra details: ${customPrompt || 'None'}.`;
    }

    // Append writing language instructions for native precision
    let languageInstruction = '';
    if (writingLanguage === 'hi') {
      languageInstruction = `
Rules:
1. Write the response entirely in beautiful, highly polite, and respectful HINDI script (Devanagari / हिन्दी लिपि). Use warm, cultural, and elegant phrasing (e.g., 'स्नेही स्वभाव', 'पारिवारिक मूल्यों में विश्वास', 'सकारात्मक दृष्टिकोण').
2. Keep it warm, authentic, and highly presentable. Length should be 2 to 3 paragraphs (about 120-180 words).
3. Do NOT include any English or Roman characters except for specific technical degrees if unavoidable (like B.Tech, M.B.A.).
4. Return ONLY the Hindi text, without any English labels, markdown bold headers, or introductory conversational filler like "यहाँ आपका बायोडाटा है".`;
    } else if (writingLanguage === 'hinglish') {
      languageInstruction = `
Rules:
1. Write the response entirely in HINGLISH (Hindi written using the English/Roman alphabet). For example, "Mujhe naye logo se milna aur nayi jagah ghoomna pasand hai. Main ek simple aur down-to-earth person hoon."
2. Keep the language natural, friendly, polite, and respectful, as commonly spoken in modern respectful Indian families.
3. Keep the length to about 100-150 words.
4. Return ONLY the Hinglish text, without any labels, markdown bold headers, or introductory conversational filler like "Here is your bio".`;
    } else {
      languageInstruction = `
Rules:
1. Write a high-impact, professional, and action-oriented summary or objective in English.
2. Focus on strengths, career aspirations, and values.
3. Keep it professional, concise, and elegant. Length should be about 100-150 words.
4. Return ONLY the text, without any labels, markdown bold headers, or introductory conversational filler like "Here is your objective".`;
    }

    prompt += languageInstruction;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
    });

    const bioText = response.text || '';
    res.json({ text: bioText.trim() });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: error?.message || 'Failed to generate bio text using Gemini.' });
  }
});

// Setup Vite development server or production static serving
async function configureApp() {
  if (process.env.NODE_ENV !== 'production') {
    console.log('Running in DEVELOPMENT mode with Vite Middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('Running in PRODUCTION mode...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

configureApp().catch((err) => {
  console.error('Error starting the server:', err);
});
