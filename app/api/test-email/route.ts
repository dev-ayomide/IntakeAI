import { NextRequest } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get('email') || 'ayotaiwo760@gmail.com';

  try {
    const result = await resend.emails.send({
      from: 'Taiwo Ayomide <onboarding@resend.dev>',
      to: email,
      subject: 'Test Email from Your Intake Agent',
      html: `
        <!DOCTYPE html>
        <html>
          <body style="font-family: sans-serif; padding: 20px;">
            <h2>🎉 Test Email Successful!</h2>
            <p>If you're reading this, your email integration is working perfectly.</p>
            <p><strong>Sent to:</strong> ${email}</p>
            <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
          </body>
        </html>
      `,
    });

    return Response.json({
      success: true,
      message: `Test email sent to ${email}`,
      result,
    });
  } catch (error) {
    console.error('Error sending test email:', error);
    return Response.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
