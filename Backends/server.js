const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

// Initialize Google Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// Updated model name - use gemini-1.5-flash or gemini-1.5-pro for vision capabilities
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// Helper function to convert file to base64
function fileToGenerativePart(path, mimeType) {
  return {
    inlineData: {
      data: Buffer.from(fs.readFileSync(path)).toString("base64"),
      mimeType
    }
  };
}

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for frontend communication
app.use(cors());
app.use(express.json());

// Configure multer for file uploads
const upload = multer({ 
  dest: 'uploads/',
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Accept only image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// OCR endpoint
app.post('/api/ocr', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: 'Gemini API key not configured. Please add GEMINI_API_KEY to your .env file' 
      });
    }

    const imagePath = req.file.path;
    const mimeType = req.file.mimetype;
    
    // Prepare the image for Gemini API
    const imagePart = fileToGenerativePart(imagePath, mimeType);
    
    // Create prompt for text extraction
    const prompt = "Extract all text from this image. Return only the text content, no explanations or formatting. If no text is found, return 'No text found'.";
    
    // Perform OCR using Gemini 1.5 Flash (which supports vision)
    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const extractedText = response.text();

    // Clean up uploaded file
    fs.unlinkSync(imagePath);

    // Return extracted text
    res.json({ 
      success: true, 
      text: extractedText.trim(),
      message: 'Text extracted successfully using Gemini 1.5 Flash API'
    });

  } catch (error) {
    console.error('OCR Error:', error);
    
    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    // Handle specific API errors
    let errorMessage = 'Failed to process image';
    if (error.message && error.message.includes('API_KEY')) {
      errorMessage = 'Invalid API key. Please check your Gemini API key.';
    } else if (error.message && error.message.includes('quota')) {
      errorMessage = 'API quota exceeded. Please check your Gemini API usage.';
    } else if (error.message && error.message.includes('not found')) {
      errorMessage = 'Model not found. Please check the model name or your API access.';
    } else if (error.message) {
      errorMessage = error.message;
    }

    res.status(500).json({ 
      error: errorMessage,
      message: 'Please check your Gemini API configuration'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'OCR API is running' });
});

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File size too large. Maximum 5MB allowed.' });
    }
  }
  res.status(500).json({ error: error.message });
});

// Create uploads directory if it doesn't exist
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

app.listen(PORT, () => {
  console.log(`OCR API server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;