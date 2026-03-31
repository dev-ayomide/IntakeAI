# Complete Setup Guide

Follow these steps to get your AI Client Intake Agent up and running.

## Phase 1: Basic Setup (Already Done ✅)

The project structure is already created. Now you need to configure your services.

## Phase 2: Set Up Supabase (Required)

### 1. Create a Supabase Account
1. Go to https://supabase.com
2. Sign up for a free account
3. Create a new project

### 2. Run the Database Schema
1. In your Supabase dashboard, go to **SQL Editor**
2. Open the file `supabase-schema.sql` in this project
3. Copy the entire SQL content
4. Paste it into the SQL Editor and click **Run**
5. This creates your `leads` and `messages` tables

### 3. Get Your Supabase Credentials
1. In Supabase dashboard, go to **Settings** → **API**
2. Copy your **Project URL** and **anon/public key**
3. Add them to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

## Phase 3: Set Up Email (Resend)

### 1. Create a Resend Account
1. Go to https://resend.com
2. Sign up for a free account (3,000 emails/month free)

### 2. Get Your API Key
1. In Resend dashboard, go to **API Keys**
2. Create a new API key
3. Add it to `.env.local`:
   ```
   RESEND_API_KEY=re_your-key-here
   ```

### 3. (Optional) Verify Your Domain
- For production, verify your own domain in Resend
- For testing, you can use the default `onboarding@resend.dev` sender
- Update the sender email in `lib/email.ts`

## Phase 4: Set Up Booking (Cal.com)

### 1. Create a Cal.com Account
1. Go to https://cal.com
2. Sign up for a free account

### 2. Create an Event Type
1. Create a new event type (e.g., "Discovery Call")
2. Set duration to 30 minutes
3. Configure your availability

### 3. Get Your Booking Link
1. Copy your public booking link
2. Add it to `.env.local`:
   ```
   CAL_COM_BOOKING_URL=https://cal.com/yourname/discovery
   ```

## Phase 5: Choose Your AI Provider

### Option A: Use Claude (Anthropic)
1. Go to https://console.anthropic.com
2. Sign up and get an API key
3. Add to `.env.local`:
   ```
   ANTHROPIC_API_KEY=sk-ant-your-key-here
   ```
4. No code changes needed - it's the default

### Option B: Use Grok (xAI)
1. See `GROK_SETUP.md` for detailed instructions
2. Get your xAI API key
3. Update the chat API route as described

## Testing Your Setup

### 1. Start the Development Server
```bash
npm run dev
```

### 2. Test the Complete Flow
1. Visit http://localhost:3000
2. Fill out the intake form
3. Have a conversation with the AI
4. Check your Supabase dashboard - leads and messages should appear
5. Check your email - you should receive the qualification email

### 3. Test the Dashboard
1. Visit http://localhost:3000/dashboard
2. You should see all your leads
3. Click on a lead to view the conversation

## Deployment (Phase 4)

### Deploy to Vercel

1. Push your code to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Add all environment variables from `.env.local`
5. Deploy!

## Environment Variables Checklist

Make sure you have all these in `.env.local`:

```bash
# AI Provider (choose one)
ANTHROPIC_API_KEY=sk-ant-...
# OR
XAI_API_KEY=xai-...

# Database (required)
NEXT_PUBLIC_SUPABASE_URL=https://...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

# Email (required)
RESEND_API_KEY=re_...

# Booking (required)
CAL_COM_BOOKING_URL=https://cal.com/yourname/discovery
```

## Troubleshooting

### "API key not found" errors
- Check that your `.env.local` file exists in the root directory
- Restart your dev server after adding environment variables

### Database errors
- Verify you ran the SQL schema in Supabase
- Check that your Supabase URL and key are correct
- Make sure your Supabase project is active

### Email not sending
- Check your Resend API key
- Verify the sender email domain
- Check Resend dashboard for error logs

### AI not responding
- Verify your API key is correct
- Check the console for error messages
- Ensure you have API credits/access

## Next Steps

Once everything is working:
1. Use the app for 7 days with real inquiries
2. Polish the UI (Phase 4)
3. Deploy to production
4. Share your demo on X!

See `build-blueprint.html` for the complete 21-day plan.
