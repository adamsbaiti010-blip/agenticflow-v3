import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { Resend } from 'resend';

// Initialize Resend with an API Key
// Note: You will need to add RESEND_API_KEY to your .env file
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    // 1. Save to local JSON (Database backup)
    const filePath = path.join(process.cwd(), 'waitlist.json');
    let waitlist = [];
    if (fs.existsSync(filePath)) {
      const fileData = fs.readFileSync(filePath, 'utf8');
      waitlist = JSON.parse(fileData);
    }

    if (!waitlist.some((entry: any) => entry.email === email)) {
      waitlist.push({ email, timestamp: new Date().toISOString() });
      fs.writeFileSync(filePath, JSON.stringify(waitlist, null, 2));
    }

    // 2. Send email notification to YOU
    // If you don't have an API key yet, this part will skip or log an error
    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: 'AgenticFlow <onboarding@resend.dev>',
        to: 'adamsbaiti010@gmail.com',
        subject: '🚀 New Lead for AgenticFlow!',
        html: `
          <h1>You have a new waitlist signup!</h1>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
          <hr />
          <p>Go close that lead!</p>
        `,
      });
    } else {
      console.warn('RESEND_API_KEY is missing. Skipping email notification.');
    }

    return NextResponse.json({ message: 'Success' }, { status: 200 });
  } catch (err) {
    console.error('Waitlist API Error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
