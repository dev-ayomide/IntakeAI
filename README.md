# IntakeAI - AI-Powered Client Qualification

> **Automated client intake that qualifies leads while you sleep.** Built in 8 hours with AI assistance.

![IntakeAI](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 🎯 What It Does

**IntakeAI** is a full-stack AI agent that handles client qualification automatically:

- ✅ **Instant 24/7 response** to inquiries
- ✅ **Smart qualification** based on budget, timeline, and needs
- ✅ **Automatic booking** sends Cal.com links to qualified leads
- ✅ **Email automation** with personalized follow-ups
- ✅ **Dashboard** to track all conversations

Perfect for freelancers, consultants, and agencies who lose leads because they can't respond fast enough.

---

## 🚀 Demo

### Landing Page
Clean intake form that captures lead information

### Chat Interface
Real-time AI qualification conversation

### Dashboard
Track and manage all your leads

---

## ⚡ Quick Start

### 1-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ai-client-intake-agent)

### Manual Setup

```bash
# Clone the repo
git clone https://github.com/yourusername/ai-client-intake-agent.git
cd ai-client-intake-agent

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Add your API keys to .env.local

# Run locally
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔑 Required API Keys

You'll need accounts for these services (all have generous free tiers):

1. **Groq** - AI inference ([console.groq.com](https://console.groq.com))
2. **Supabase** - Database ([supabase.com](https://supabase.com))
3. **Resend** - Email sending ([resend.com](https://resend.com))
4. **Cal.com** - Meeting booking ([cal.com](https://cal.com))

### Environment Variables

```env
# AI Provider
GROQ_API_KEY=your-groq-api-key

# Database
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Email
RESEND_API_KEY=your-resend-api-key

# Booking
CAL_COM_BOOKING_URL=https://cal.com/yourname/discovery
```

### Database Setup

1. Create a new Supabase project
2. Go to SQL Editor
3. Run the SQL from `supabase-schema.sql`
4. Done!

---

## 🏗️ Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Frontend** | Next.js 16 + TypeScript | Modern React framework with App Router |
| **Styling** | Tailwind CSS v4 | Utility-first CSS with custom design system |
| **AI** | Groq (Llama 3.3 70B) | Blazing fast inference (~500 tokens/sec) |
| **Database** | Supabase (PostgreSQL) | Real-time database with generous free tier |
| **Email** | Resend | Clean API, 3k emails/month free |
| **Booking** | Cal.com | Open-source scheduling platform |
| **Deployment** | Vercel | Zero-config Next.js hosting |

**Total Cost:** $0/month for most users (free tiers cover everything)

---

## 🎨 Features

### For Leads
- Simple, clean intake form
- Natural conversation with AI
- Immediate response (even at 3 AM)
- Booking link sent automatically if qualified

### For You
- Dashboard showing all leads
- Full conversation history
- Status tracking (new, qualified, not fit)
- Email automation
- Zero maintenance

### AI Capabilities
- Asks relevant qualifying questions
- Understands budget constraints
- Evaluates timeline fit
- Makes qualification decisions
- Sends appropriate follow-ups

---

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   ├── chat/route.ts          # AI conversation handler
│   │   └── intake/route.ts        # Lead creation
│   ├── chat/[leadId]/page.tsx     # Chat interface
│   ├── dashboard/page.tsx         # Leads dashboard
│   ├── page.tsx                   # Landing page
│   └── layout.tsx                 # Root layout
├── lib/
│   ├── supabase.ts               # Database client
│   └── email.ts                  # Email templates
├── supabase-schema.sql           # Database schema
└── .env.local.example            # Environment template
```

---

## 🎯 How It Works

```mermaid
graph LR
    A[Lead fills form] --> B[Saved to Supabase]
    B --> C[AI chat begins]
    C --> D{Qualified?}
    D -->|Yes| E[Send booking link]
    D -->|No| F[Send polite decline]
    E --> G[Update dashboard]
    F --> G
```

1. **Lead submits form** with name, email, project details
2. **AI starts conversation** asking about budget, timeline, needs
3. **Qualification decision** made after 3-4 exchanges
4. **Automatic email** sent with booking link (qualified) or resources (not fit)
5. **Dashboard updated** with conversation history and status

---

## ⚙️ Customization

### Change AI Model

Edit `app/api/chat/route.ts`:

```typescript
// Current: Llama 3.3 70B
model: 'llama-3.3-70b-versatile',

// Fast option: Llama 3.1 8B
model: 'llama-3.1-8b-instant',

// Powerful option: Llama 3.1 405B
model: 'llama-3.1-405b-reasoning',
```

### Adjust Qualification Criteria

Edit the `SYSTEM_PROMPT` in `app/api/chat/route.ts`:

```typescript
const SYSTEM_PROMPT = `You are a professional intake assistant...
Qualification criteria:
- Budget: at least $X/month
- Timeline: ready to start within 60 days
- Problem: within your expertise
...`
```

### Customize Email Templates

Edit `lib/email.ts` to change email content and styling.

---

## 📊 Cost Breakdown

| Service | Free Tier | Cost After |
|---------|-----------|------------|
| Groq | 14,400 requests/day | $0.05 per 1M tokens |
| Supabase | 500MB database | $25/month |
| Resend | 3,000 emails/month | $20/month |
| Cal.com | Unlimited bookings | Free (open source) |
| Vercel | Hobby projects | $20/month |

**Realistic monthly cost for 50-100 leads:** $0

---

## 🔒 Security & Privacy

- ✅ Row-level security enabled on Supabase
- ✅ API keys stored in environment variables
- ✅ No client-side secrets exposure
- ✅ HTTPS enforced on all endpoints
- ✅ Input validation on all forms

---

## 🚢 Deployment

### Deploy to Vercel

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git push origin main

# Connect to Vercel
vercel --prod

# Add environment variables in Vercel dashboard
```

Or use the 1-click deploy button at the top.

---

## 🤝 Contributing

Contributions welcome! Feel free to:

- 🐛 Report bugs
- 💡 Suggest features
- 🔧 Submit PRs
- ⭐ Star the repo

---

## 📝 License

MIT License - see [LICENSE](LICENSE)

---

## 🙏 Acknowledgments

Built in 8 hours with:
- [Claude](https://claude.ai) for AI-assisted development
- [Groq](https://groq.com) for blazing-fast inference
- [Next.js](https://nextjs.org) for the framework
- [Vercel](https://vercel.com) for hosting
- [Supabase](https://supabase.com) for the database

---

## 💬 Questions?

- **Issues:** [GitHub Issues](https://github.com/yourusername/ai-client-intake-agent/issues)
- **Discussions:** [GitHub Discussions](https://github.com/yourusername/ai-client-intake-agent/discussions)
- **Twitter:** [@yourhandle](https://twitter.com/yourhandle)

---

<div align="center">

**Built with ❤️ by [Your Name](https://github.com/yourusername)**

If this helped you, give it a ⭐ and share it with others!

</div>
