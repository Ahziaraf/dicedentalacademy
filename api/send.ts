import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_EMAIL,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, company, message } = req.body;

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #085567;">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Current Practice/Institution:</strong> ${company || 'Not provided'}</p>
        <p><strong>Message:</strong></p>
        <p style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #085567;">
          ${message.replace(/\n/g, '<br />')}
        </p>
        <hr style="border: none; border-top: 1px solid #ddd; margin-top: 30px;" />
        <p style="color: #666; font-size: 12px;">This email was sent from the DICE Dental Academy contact form.</p>
      </div>
    `;

    // Send email to admin
    await transporter.sendMail({
      from: process.env.GMAIL_EMAIL,
      to: 'abdullahziaraf991@gmail.com',
      subject: `New Contact Form Submission from ${name}`,
      html: emailHtml,
    });

    // Send confirmation email to user
    const confirmationHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #085567;">Thank You for Contacting DICE Dental Academy</h2>
        <p>Dear ${name},</p>
        <p>We have received your message and will get back to you soon.</p>
        <p style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #085567; margin: 20px 0;">
          <strong>Your Message:</strong><br />
          ${message.replace(/\n/g, '<br />')}
        </p>
        <p>Best regards,<br /><strong>DICE Dental Academy Team</strong></p>
      </div>
    `;

    await transporter.sendMail({
      from: process.env.GMAIL_EMAIL,
      to: email,
      subject: 'We received your message - DICE Dental Academy',
      html: confirmationHtml,
    });

    return res.status(200).json({ 
      success: true, 
      message: 'Emails sent successfully' 
    });
  } catch (error) {
    console.error('Email sending error:', error);
    return res.status(400).json({ error: 'Failed to send email' });
  }

