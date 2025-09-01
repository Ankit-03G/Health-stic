/**
 * AI Health & Lifestyle Optimizer — Complete Server
 */

import express from 'express';
import cors from 'cors';
import PDFDocument from 'pdfkit';
import fetch from 'node-fetch';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// ---------- Helpers ----------
const nowDateTime = () => new Date().toISOString().replace('T', ' ').slice(0, 19);

const dietPrompt = ({ age, gender, activity_level, health_goals, dietary_restrictions }) => `You are a certified nutritionist. Create a CONCISE 7-day diet plan.

User: Age ${age}, ${gender}, ${activity_level} activity, Goals: ${health_goals}, Restrictions: ${dietary_restrictions}

Provide ONLY:
1. Daily calorie target
2. Each day with 3 meals + 2 snacks (food items only, no descriptions)
3. Weekly shopping list (essentials only)

Keep each meal to 1-2 lines maximum. No explanations or extra text.
Format without asterisks or markdown symbols.`;

const lifestylePrompt = ({ age, activity_level, health_goals, stress_level, sleep_hours }) => `You are a wellness coach. Create a BRIEF weekly lifestyle plan.

User: Age ${age}, ${activity_level} activity, Goals: ${health_goals}, Stress: ${stress_level}/10, Sleep: ${sleep_hours}h

Provide ONLY:
1. Weekly exercise schedule (3-4 activities max)
2. 3 sleep improvement tips
3. 3 stress management techniques
4. 3 daily habits to build

Keep everything concise - single sentences only.
Format without asterisks or markdown symbols.`;

async function groqChatCompletion({ model = 'llama3-70b-8192', apiKey, prompt }) {
  const key = apiKey || process.env.GROQ_API_KEY;
  if (!key) throw new Error('Missing Groq API key: provide in request or set GROQ_API_KEY');

  const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      temperature: 0.7,
      messages: [
        { role: 'system', content: 'You are a helpful, concise expert.' },
        { role: 'user', content: prompt }
      ]
    })
  });

  if (!resp.ok) throw new Error(`Groq API error (${resp.status}): ${await resp.text()}`);
  const data = await resp.json();
  return data?.choices?.[0]?.message?.content?.trim() || '';
}

// ---------- PDF Helper Functions ----------
function sectionHeader(doc, title) {
  doc.fillColor('#0B3D91').fontSize(14).font('Helvetica-Bold').text(title, { underline: true });
  doc.moveDown(0.5);
}

function divider(doc) {
  doc.moveDown(1);
  doc.strokeColor('#CCCCCC').lineWidth(1).moveTo(50, doc.y).lineTo(545, doc.y).stroke();
  doc.moveDown(1);
}

function renderProfileBox(doc, profile, date) {
  const boxX = 50, boxY = doc.y, boxW = 495, boxH = 150;
  doc.roundedRect(boxX, boxY, boxW, boxH, 8).stroke();
  doc.rect(boxX, boxY, boxW, 28).fill('#0B3D91');
  doc.fill('#FFFFFF').fontSize(12).text('PROFILE SUMMARY', boxX + 12, boxY + 8);
  doc.fill('#000000');

  const rows = [
    ['Age', `${profile.age} years`],
    ['Gender', profile.gender],
    ['Activity Level', profile.activity_level],
    ['Health Goals', profile.health_goals],
    ['Sleep Avg.', `${profile.sleep_hours} hours`],
    ['Stress Level', `${profile.stress_level}/10`],
    ['Generated', (date || '').split(' ')[0]]
  ];
  let y = boxY + 36;
  rows.forEach(([k, v]) => {
    doc.font('Helvetica-Bold').fontSize(10).text(k, boxX + 12, y, { width: 120 });
    doc.font('Helvetica').fontSize(10).text(v, boxX + 140, y, { width: boxW - 152 });
    y += 18;
  });
  doc.moveDown(2);
  doc.y = boxY + boxH + 12;
}

function renderSection(doc, text) {
  const clean = (s) => s.replace(/\*/g, '').replace(/#+/g, '').replace(/```/g, '').replace(/---/g, '').trim();
  const lines = (text || '').split('\n').map(l => clean(l)).filter(Boolean);

  const isHeader = (line) =>
    /^(day\s*\d+|breakfast|lunch|dinner|snack|calorie|exercise|workout|sleep|stress|habit|weekly|shopping|grocery)/i.test(line);

  lines.forEach(line => {
    if (isHeader(line)) {
      doc.moveDown(0.3).fillColor('#0E6B0E').font('Helvetica-Bold').fontSize(11).text(line);
    } else {
      doc.fillColor('#000000').font('Helvetica').fontSize(10).text(`• ${line}`, { indent: 15, lineGap: 2 });
    }
  });
}

// ---------- API Routes ----------

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'Diet Recommendation API',
    timestamp: nowDateTime() 
  });
});

// Generate diet and lifestyle plans
app.post('/api/generate', async (req, res) => {
  try {
    const { apiKey, age, gender, activity_level, health_goals, dietary_restrictions, stress_level, sleep_hours } = req.body || {};
    
    // Validation
    if (!age || !gender || !activity_level || !health_goals || stress_level == null || !sleep_hours) {
      return res.status(400).json({ error: 'Missing required fields: age, gender, activity_level, health_goals, stress_level, sleep_hours' });
    }

    if (!apiKey) {
      return res.status(400).json({ error: 'Groq API key is required' });
    }

    console.log('Generating plans for user:', { age, gender, activity_level, health_goals });

    // Generate both plans
    const diet_plan = await groqChatCompletion({ 
      apiKey, 
      prompt: dietPrompt({ age, gender, activity_level, health_goals, dietary_restrictions: dietary_restrictions || 'None' }) 
    });
    
    const lifestyle_plan = await groqChatCompletion({ 
      apiKey, 
      prompt: lifestylePrompt({ age, activity_level, health_goals, stress_level, sleep_hours }) 
    });

    const response_data = {
      diet_plan,
      lifestyle_plan,
      generated_date: nowDateTime(),
      user_data: {
        age: String(age),
        gender,
        activity_level,
        health_goals,
        dietary_restrictions: dietary_restrictions || 'None',
        stress_level: String(stress_level),
        sleep_hours: String(sleep_hours)
      }
    };

    console.log('Plans generated successfully');
    res.json(response_data);
  } catch (err) {
    console.error('Diet generation error:', err);
    res.status(500).json({ error: String(err.message || err) });
  }
});

// Generate PDF report
app.post('/api/pdf', async (req, res) => {
  try {
    const plan = req.body;
    if (!plan || !plan.diet_plan || !plan.lifestyle_plan || !plan.user_data) {
      return res.status(400).json({ error: 'Invalid plan payload. Missing diet_plan, lifestyle_plan, or user_data.' });
    }

    console.log('Generating PDF for plan...');

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="Health_Plan_${Date.now()}.pdf"`);

    const doc = new PDFDocument({ size: 'A4', margins: { top: 50, bottom: 50, left: 50, right: 50 } });
    doc.pipe(res);

    // Title
    doc.fillColor('#0B3D91').fontSize(22).font('Helvetica-Bold').text('PERSONALIZED HEALTH & WELLNESS PLAN', { align: 'center' });
    doc.moveDown(1.5);

    // Profile summary box
    renderProfileBox(doc, plan.user_data, plan.generated_date);

    divider(doc);

    sectionHeader(doc, '🥗 7-DAY NUTRITION PLAN');
    renderSection(doc, plan.diet_plan);

    divider(doc);

    sectionHeader(doc, '🏃 WEEKLY LIFESTYLE PLAN');
    renderSection(doc, plan.lifestyle_plan);

    // Footer
    doc.moveDown(2);
    doc.fillColor('#666666').fontSize(8).text(
      'DISCLAIMER: This AI-generated plan is for informational purposes only. Consult healthcare professionals before making significant dietary or lifestyle changes.',
      { align: 'center' }
    );

    doc.end();
    console.log('PDF generated successfully');
  } catch (err) {
    console.error('PDF generation error:', err);
    res.status(500).json({ error: String(err.message || err) });
  }
});

// ---------- Serve static files ----------
app.use(express.static(join(__dirname, 'public')));

// ---------- Start Server ----------
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Diet Recommendation Server running at http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});