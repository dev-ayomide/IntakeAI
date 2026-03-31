import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendQualifiedEmail(name: string, email: string, calLink: string) {
  try {
    await resend.emails.send({
      from: 'Taiwo Ayomide <onboarding@resend.dev>', // Replace with your verified domain when ready
      to: email,
      subject: `Let's talk, ${name} — here's how to book time with me`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: #f8f9fa; padding: 30px; border-radius: 8px;">
              <h2 style="color: #1a1a1a; margin-top: 0;">Hi ${name},</h2>

              <p>Thanks for taking a few minutes to chat with me. Based on what you shared, I think there's a strong fit here.</p>

              <p>I've set aside time specifically for conversations like yours. You can book a free 30-minute discovery call here:</p>

              <div style="text-align: center; margin: 30px 0;">
                <a href="${calLink}" style="display: inline-block; background: #2563eb; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 16px;">
                  Book Your Call →
                </a>
              </div>

              <p>Looking forward to it.</p>

              <p style="margin-top: 30px; color: #666; font-size: 14px;">
                Best,<br>
                Your Team
              </p>
            </div>
          </body>
        </html>
      `,
    });

    console.log(`Qualified email sent to ${email}`);
    return { success: true };
  } catch (error) {
    console.error('Error sending qualified email:', error);
    return { success: false, error };
  }
}

export async function sendNotFitEmail(name: string, email: string, reason: string) {
  try {
    await resend.emails.send({
      from: 'Taiwo Ayomide <onboarding@resend.dev>', // Replace with your verified domain when ready
      to: email,
      subject: `Thanks for reaching out, ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: #f8f9fa; padding: 30px; border-radius: 8px;">
              <h2 style="color: #1a1a1a; margin-top: 0;">Hi ${name},</h2>

              <p>Thanks for taking the time to share what you're working on.</p>

              <p>After our conversation, I want to be upfront: I don't think I'm the right fit for what you need right now — ${reason}.</p>

              <p>That said, I genuinely appreciate you considering me, and I hope you find the right person quickly.</p>

              <p style="margin-top: 30px; color: #666; font-size: 14px;">
                Best,<br>
                Your Team
              </p>
            </div>
          </body>
        </html>
      `,
    });

    console.log(`Not-a-fit email sent to ${email}`);
    return { success: true };
  } catch (error) {
    console.error('Error sending not-a-fit email:', error);
    return { success: false, error };
  }
}
