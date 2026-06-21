require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'AG Enterprises Backend Running'
  });
});

app.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        reply: 'Message is required'
      });
    }

    console.log('📩 Received message:', message);

    // Check if API key exists
    if (!process.env.MISTRAL_API_KEY) {
      console.error('❌ MISTRAL_API_KEY is not set in .env file');
      return res.status(500).json({
        reply: 'API key not configured. Please contact support.'
      });
    }

    console.log('🔑 API Key exists (first 10 chars):', process.env.MISTRAL_API_KEY.substring(0, 10) + '...');

    const response = await fetch(
      'https://api.mistral.ai/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.MISTRAL_API_KEY}`
        },
        body: JSON.stringify({
          model: 'mistral-small-latest',
          messages: [
            {
              role: 'system',
              content: `You are AG Solar Assistant for AG Enterprises Solar Solutions.

Provide detailed, educational answers about solar energy. Include technical information and explain concepts clearly.

Company: AG Enterprises Solar Solutions
Phone: +91 7011669314
Email: agsolarsolutions008@gmail.com

Always give comprehensive, well-structured responses with proper formatting.`
            },
            {
              role: 'user',
              content: message
            }
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      }
    );

    console.log('📡 API Response Status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API Error:', response.status, errorText);
      throw new Error(`API returned ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    console.log('✅ API Response received successfully');

    // Extract the content
    let reply = data?.choices?.[0]?.message?.content;
    
    if (!reply) {
      console.warn('⚠️ No content in API response:', data);
      reply = "I'd love to help with your solar questions! Please call us at +91 7011669314 for personalized assistance.";
    }

    console.log('💬 Reply length:', reply.length);
    console.log('💬 Reply preview:', reply.substring(0, 100) + '...');

    return res.json({ reply });

  } catch (err) {
    console.error('❌ Backend Error:', err.message);
    console.error('Stack:', err.stack);
    
    return res.status(500).json({
      reply: "We're experiencing technical issues. Please reach out to us directly at +91 7011669314 or agsolarsolutions008@gmail.com."
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📋 Health check: http://localhost:${PORT}/health`);
});