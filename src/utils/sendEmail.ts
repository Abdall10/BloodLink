import nodemailer from 'nodemailer';

export async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    tls: {
      rejectUnauthorized: false, // ⚡ ضروري تضيف هذه
    },
  });

  await transporter.sendMail({
    from: `"BloodLink" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
}
