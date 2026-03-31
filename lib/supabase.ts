import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Lead = {
  id: string;
  name: string;
  email: string;
  service_interest: string;
  budget?: string;
  status: 'new' | 'qualified' | 'not_fit' | 'booked';
  created_at: string;
};

export type Message = {
  id: string;
  lead_id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
};
