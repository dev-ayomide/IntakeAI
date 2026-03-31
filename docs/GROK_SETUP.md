# Switching to Grok API (xAI)

If you want to use Grok instead of Claude, follow these steps:

## 1. Get Your Grok API Key

1. Go to https://console.x.ai
2. Sign up or log in
3. Navigate to API Keys
4. Create a new API key
5. Add it to `.env.local`:
   ```
   XAI_API_KEY=your-xai-key-here
   ```

## 2. Install the xAI SDK

```bash
npm install @ai-sdk/openai
```

Note: Grok uses OpenAI-compatible API, so we can use the OpenAI SDK.

## 3. Update the Chat API Route

Replace the contents of `app/api/chat/route.ts` with:

```typescript
import { NextRequest } from 'next/server';
import { supabase } from '@/lib/supabase';
import { sendQualifiedEmail, sendNotFitEmail } from '@/lib/email';

const SYSTEM_PROMPT = `You are a professional intake assistant for a freelance consultant.
Your job is to qualify potential clients by asking 3-4 friendly questions.
Ask about: their main challenge, timeline, and budget range.
After 3-4 exchanges, decide if they are a good fit.

When you have made a final qualification decision, append this to your message:
[DECISION: {"qualified": true, "reason": "good budget and clear timeline"}]
or
[DECISION: {"qualified": false, "reason": "budget too low"}]
Only append this once, on your final message.

If good fit: say "Great news — you're a perfect fit. I'll send you a booking link shortly."
If not a fit: say "Thanks for sharing. Based on your needs, I don't think I'm the right fit, but I'd love to point you in the right direction."
Be warm, professional, and concise. One question at a time.`;

export async function POST(req: NextRequest) {
  try {
    const { leadId, message } = await req.json();

    if (!leadId || !message) {
      return Response.json(
        { error: 'Lead ID and message are required' },
        { status: 400 }
      );
    }

    // Get lead details
    const { data: lead, error: leadError } = await supabase
      .from('leads')
      .select('*')
      .eq('id', leadId)
      .single();

    if (leadError || !lead) {
      return Response.json(
        { error: 'Lead not found' },
        { status: 404 }
      );
    }

    // Save the user's message to the database
    const { error: userMessageError } = await supabase
      .from('messages')
      .insert({
        lead_id: leadId,
        role: 'user',
        content: message,
      });

    if (userMessageError) {
      console.error('Error saving user message:', userMessageError);
      return Response.json(
        { error: 'Failed to save message' },
        { status: 500 }
      );
    }

    // Fetch all messages for this lead to build conversation history
    const { data: messages, error: fetchError } = await supabase
      .from('messages')
      .select('*')
      .eq('lead_id', leadId)
      .order('created_at', { ascending: true });

    if (fetchError || !messages) {
      console.error('Error fetching messages:', fetchError);
      return Response.json(
        { error: 'Failed to fetch conversation history' },
        { status: 500 }
      );
    }

    // Format messages for Grok API
    const formattedMessages = messages.map((msg) => ({
      role: msg.role as 'user' | 'assistant',
      content: msg.content,
    }));

    // Call Grok API (OpenAI-compatible)
    const response = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.XAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'grok-beta',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...formattedMessages,
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`Grok API error: ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices[0]?.message?.content || '';

    // Check if Grok made a qualification decision
    const decisionMatch = reply.match(/\[DECISION: ({.*?})\]/);
    let cleanReply = reply;

    if (decisionMatch) {
      try {
        const decision = JSON.parse(decisionMatch[1]);

        // Remove the decision block from the reply shown to the user
        cleanReply = reply.replace(/\[DECISION: {.*?}\]/, '').trim();

        // Update lead status
        const newStatus = decision.qualified ? 'qualified' : 'not_fit';
        await supabase
          .from('leads')
          .update({ status: newStatus })
          .eq('id', leadId);

        // Send appropriate email
        const calLink = process.env.CAL_COM_BOOKING_URL || 'https://cal.com/yourname/discovery';

        if (decision.qualified) {
          await sendQualifiedEmail(lead.name, lead.email, calLink);
        } else {
          await sendNotFitEmail(lead.name, lead.email, decision.reason || 'your needs are outside my area of expertise');
        }

        console.log(`Lead ${leadId} status updated to ${newStatus}, email sent`);
      } catch (error) {
        console.error('Error parsing decision:', error);
      }
    }

    // Save Grok's response to the database
    const { error: assistantMessageError } = await supabase
      .from('messages')
      .insert({
        lead_id: leadId,
        role: 'assistant',
        content: cleanReply,
      });

    if (assistantMessageError) {
      console.error('Error saving assistant message:', assistantMessageError);
      return Response.json(
        { error: 'Failed to save response' },
        { status: 500 }
      );
    }

    return Response.json({ reply: cleanReply });
  } catch (error) {
    console.error('Error in chat route:', error);
    return Response.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}
```

## 4. Test the Integration

1. Make sure you have your xAI API key in `.env.local`
2. Start the dev server: `npm run dev`
3. Test a conversation to ensure Grok is responding correctly

## Notes

- Grok API is OpenAI-compatible, so the integration is straightforward
- The main model is `grok-beta`
- Pricing and rate limits may differ from Claude
- If you want to switch back to Claude later, just revert the chat route file

## Troubleshooting

If you get API errors:
1. Check that your API key is correct
2. Verify you have API access enabled on your xAI account
3. Check the xAI status page for any outages
4. Review the console logs for detailed error messages
