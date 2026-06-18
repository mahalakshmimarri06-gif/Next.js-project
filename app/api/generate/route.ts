import { NextResponse } from 'next/server';
import { supabase } from '../../lib/supabaseClient';
export async function POST(req: Request) {
  try {
    const { subject, topics, date } = await req.json();
    const planContent = `Study plan for ${subject} on ${date} covering ${topics}.`;
 
    const { data, error } = await supabase
  .schema('public')
  .from('plans')
  .insert([
    { 
      subject: subject, 
      topics: topics, 
      exam_date: date, 
      plan_content: planContent 
    }
  ])
  .select(); // .select() is used to return the data you just inserted
   
  if (error) {
  return NextResponse.json({ error: error.message }, { status: 500 });
}

// IMPORTANT: Make sure you return the plan content here
return NextResponse.json({ plan: planContent });

    // Explicitly return the plan content
    return NextResponse.json({ plan: planContent });
  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

