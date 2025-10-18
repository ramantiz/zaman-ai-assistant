require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const multer = require('multer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Check if API key is available
if (!process.env.ZAMAN_API_KEY) {
  console.warn('⚠️  WARNING: ZAMAN_API_KEY not found in environment variables');
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB limit for audio files
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt|csv|webm|mp3|wav|m4a/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype) || file.mimetype.startsWith('audio/');
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only images, documents, and audio files are allowed'));
    }
  }
});

const audioUpload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('audio/') || file.originalname.match(/\.(webm|mp3|wav|m4a)$/)) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files are allowed'));
    }
  }
});

// CORS middleware - allow frontend to connect
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use('/uploads', express.static('uploads'));

// Chat endpoint with file support
app.post('/api/chat', async (req, res) => {
  try {
    const { message, fileIds } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Check if API key exists
    if (!process.env.ZAMAN_API_KEY) {
      console.error('❌ ZAMAN_API_KEY is missing');
      return res.status(500).json({ 
        error: 'Извините, у меня проблемы с подключением 🐾' 
      });
    }

    // Updated system prompt for Russian/Kazakh support
    const systemPrompt = `Ты — Заман, умный и добрый ассистент-кошка банка Zaman.  
Отвечай по-русски, но если человек пишет на казахском, отвечай тоже на казахском.  
Помогай с финансами, файлами, визуализациями.  
Пиши коротко, с эмодзи.  
Если загружен файл — анализируй его содержимое, а не название.  
Если уместно, предлагай: "Хочешь, я покажу график или пример?"  
Всегда сохраняй вежливый тон.`;

    const requestBody = {
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: message
        }
      ],
      max_tokens: 500,
      temperature: 0.7
    };

    // Add file support if fileIds provided
    if (fileIds && fileIds.length > 0) {
      requestBody.input_files = fileIds;
    }

    const response = await axios.post(
      'https://openai-hub.neuraldeep.tech/v1/chat/completions',
      requestBody,
      {
        headers: {
          'Authorization': `Bearer ${process.env.ZAMAN_API_KEY}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      }
    );

    const data = response.data;
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error('❌ Invalid API response structure:', data);
      return res.status(500).json({ 
        error: 'Не удалось получить ответ от Замана 🐾' 
      });
    }

    const reply = data.choices[0].message.content;
    res.json({ reply });

  } catch (error) {
    console.error('❌ Server error:', error.message);
    
    res.status(500).json({ 
      error: 'Извините, у меня проблемы с подключением 🐾' 
    });
  }
});

// File upload endpoint for OpenAI Files API
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    console.log('📎 Uploading file to OpenAI:', req.file.originalname);

    // For now, we'll use a simple file storage approach
    // In production, you'd want to upload to OpenAI Files API
    const fileId = `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Store file info (in production, you'd store the actual file ID from OpenAI)
    res.json({ 
      fileId: fileId, 
      fileName: req.file.originalname,
      message: 'Файл загружен успешно! 🐾'
    });

  } catch (error) {
    console.error('❌ File upload error:', error);
    res.status(500).json({ 
      error: 'Ошибка загрузки файла 🐾' 
    });
  }
});

// Audio transcription endpoint
app.post('/api/transcribe', audioUpload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file uploaded' });
    }

    console.log('🎤 Transcribing audio file');

    // Create FormData for the API request
    const FormData = require('form-data');
    const formData = new FormData();
    
    formData.append('file', req.file.buffer, {
      filename: 'recording.webm',
      contentType: 'audio/webm'
    });
    formData.append('model', 'whisper-1');
    formData.append('response_format', 'json');

    const response = await axios.post(
      'https://openai-hub.neuraldeep.tech/v1/audio/transcriptions',
      formData,
      {
        headers: {
          'Authorization': `Bearer ${process.env.ZAMAN_API_KEY}`,
          ...formData.getHeaders()
        }
      }
    );

    res.json({ text: response.data.text || 'Не удалось распознать речь' });

  } catch (error) {
    console.error('❌ Transcription error:', error.response?.data || error.message);
    res.status(500).json({ 
      error: 'Zaman не расслышал... попробуйте снова 🐾' 
    });
  }
});

// Text-to-speech endpoint
app.post('/api/speech', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    console.log('🔊 Generating speech for:', text.substring(0, 50) + '...');

    const response = await axios.post(
      'https://openai-hub.neuraldeep.tech/v1/audio/speech',
      {
        model: 'tts-1',
        voice: 'nova',
        input: text
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.ZAMAN_API_KEY}`,
          'Content-Type': 'application/json'
        },
        responseType: 'stream'
      }
    );

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Disposition', 'attachment; filename="zaman-speech.mp3"');
    
    response.data.pipe(res);

  } catch (error) {
    console.error('❌ Speech generation error:', error);
    res.status(500).json({ 
      error: 'Ошибка генерации речи 🐾' 
    });
  }
});

// File analysis endpoint (legacy support)
app.post('/api/analyze-file', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileName = req.file.originalname;
    const fileExtension = path.extname(fileName).toLowerCase();
    
    let analysis = '';
    
    if (['.jpg', '.jpeg', '.png', '.gif'].includes(fileExtension)) {
      analysis = `Вижу, что вы поделились изображением: ${fileName} 📸. Давайте проанализируем содержимое! 🐾`;
    } else if (['.pdf', '.doc', '.docx'].includes(fileExtension)) {
      analysis = `Получил документ: ${fileName} 📄. Сейчас изучу содержимое! 🐾`;
    } else if (['.csv', '.txt'].includes(fileExtension)) {
      analysis = `Файл данных: ${fileName} 📊. Могу показать график или анализ! 🐾`;
    } else {
      analysis = `Файл: ${fileName} 📎. Помогу разобраться с содержимым! 🐾`;
    }

    res.json({ analysis });

  } catch (error) {
    console.error('❌ File analysis error:', error);
    res.status(500).json({ 
      error: 'Ошибка анализа файла 🐾' 
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Zaman Assistant server is running 🐾' });
});

app.listen(PORT, () => {
  console.log(`🐾 Zaman Assistant server running on port ${PORT}`);
});