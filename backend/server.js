const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Mnemosyne Backend is running' });
});

/**
 * ElevenLabs Voice Synthesis Proxy
 * Takes text and returns an audio stream/blob
 */
app.post('/api/synthesize', async (req, res) => {
  const { text, voiceId } = req.body;
  const ELEVEN_LABS_API_KEY = process.env.ELEVEN_LABS_API_KEY;

  if (!ELEVEN_LABS_API_KEY) {
    return res.status(500).json({ error: 'ElevenLabs API key not configured' });
  }

  try {
    const response = await axios({
      method: 'post',
      url: `https://api.elevenlabs.io/v1/text-to-speech/${voiceId || '21m00Tcm4llvDq8ikWAM'}`, // Default voice
      data: {
        text,
        model_id: 'eleven_monolingual_v1',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.5,
        },
      },
      headers: {
        'Accept': 'audio/mpeg',
        'xi-api-key': ELEVEN_LABS_API_KEY,
        'Content-Type': 'application/json',
      },
      responseType: 'arraybuffer',
    });

    res.set('Content-Type', 'audio/mpeg');
    res.send(response.data);
  } catch (error) {
    console.error('ElevenLabs Error:', error.response ? error.response.data : error.message);
    res.status(500).json({ error: 'Failed to synthesize speech' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
