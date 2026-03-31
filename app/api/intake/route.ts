import { NextRequest } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, serviceInterest, budget } = body;

    // Validate required fields
    if (!name || !email || !serviceInterest) {
      return Response.json(
        { error: 'Name, email, and service interest are required' },
        { status: 400 }
      );
    }

    // Insert the lead into Supabase
    const { data: lead, error } = await supabase
      .from('leads')
      .insert({
        name,
        email,
        service_interest: serviceInterest,
        budget,
        status: 'new',
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return Response.json(
        { error: 'Failed to create lead' },
        { status: 500 }
      );
    }

    console.log('New lead created:', lead);

    // Create the initial assistant message
    await supabase.from('messages').insert({
      lead_id: lead.id,
      role: 'assistant',
      content: "Hi! Thanks for reaching out. I'd love to learn more about what you're looking for. Could you tell me about your main challenge or goal?"
    });

    return Response.json({
      leadId: lead.id,
      message: 'Lead created successfully',
    });
  } catch (error) {
    console.error('Error creating lead:', error);
    return Response.json(
      { error: 'Failed to create lead' },
      { status: 500 }
    );
  }
}

// Get all leads or a specific lead
export async function GET(req: NextRequest) {
  const leadId = req.nextUrl.searchParams.get('id');

  try {
    if (leadId) {
      // Get specific lead with messages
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

      const { data: messages, error: messagesError } = await supabase
        .from('messages')
        .select('*')
        .eq('lead_id', leadId)
        .order('created_at', { ascending: true });

      if (messagesError) {
        return Response.json(
          { error: 'Failed to fetch messages' },
          { status: 500 }
        );
      }

      return Response.json({ lead, messages });
    } else {
      // Get all leads
      const { data: leads, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        return Response.json(
          { error: 'Failed to fetch leads' },
          { status: 500 }
        );
      }

      return Response.json({ leads });
    }
  } catch (error) {
    console.error('Error fetching leads:', error);
    return Response.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    );
  }
}
