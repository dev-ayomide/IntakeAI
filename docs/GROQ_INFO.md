# Groq Integration Info

You're now using **Groq** for AI responses! Groq is known for extremely fast inference speeds.

## Current Setup

- **API Endpoint**: `https://api.groq.com/openai/v1/chat/completions`
- **Model**: `llama-3.3-70b-versatile`
- **API Key**: Already configured in `.env.local`

## Available Models

You can switch models by changing the `model` parameter in `app/api/chat/route.ts`:

### Fast & Capable (Recommended)
- `llama-3.3-70b-versatile` - Best balance of speed and quality ⭐
- `llama-3.1-70b-versatile` - Very fast, great for conversations
- `mixtral-8x7b-32768` - Large context window (32k tokens)

### Ultra Fast
- `llama-3.1-8b-instant` - Fastest responses, good for simple tasks
- `gemma2-9b-it` - Quick and efficient

### Most Capable
- `llama-3.1-405b-reasoning` - Most powerful, slower but very smart

## How It Works

Groq uses the OpenAI-compatible API format, so the integration is straightforward:

```typescript
const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
  },
  body: JSON.stringify({
    model: 'llama-3.3-70b-versatile',
    messages: [...],
    temperature: 0.7,
    max_tokens: 1024,
  }),
});
```

## Switching Models

To use a different model, edit line 76 in `app/api/chat/route.ts`:

```typescript
model: 'llama-3.3-70b-versatile', // Change this to any model above
```

## Benefits of Groq

- ⚡ **Extremely fast** - Groq's LPU (Language Processing Unit) is optimized for speed
- 💰 **Cost-effective** - Competitive pricing
- 🔄 **OpenAI-compatible** - Easy to integrate
- 📊 **Great models** - Access to Llama, Mixtral, and Gemma models

## Rate Limits

Free tier typically includes:
- 30 requests per minute
- 6,000 tokens per minute

Check your Groq dashboard for your specific limits.

## Troubleshooting

If you get errors:
1. Verify your API key in `.env.local`
2. Check Groq status at https://status.groq.com
3. Review rate limits in your Groq dashboard
4. Check console logs for detailed error messages

## Documentation

- Groq Docs: https://console.groq.com/docs
- API Reference: https://console.groq.com/docs/api-reference
