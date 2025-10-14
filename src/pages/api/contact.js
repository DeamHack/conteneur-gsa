import nodemailer from 'nodemailer';

export async function post({ request }) {
  const data = await request.json();
  const transporter = nodemailer.createTransport({
    host: 'smtp.conteneurgsa.com',
    port: 587,
    auth: {
      user: 'xxx',
      pass: 'xxx',
    },
  });

  await transporter.sendMail({
    from: data.email,
    to: 'info@conteneurgsa.com',
    subject: data.subject,
    text: data.message,
  });

  return new Response(JSON.stringify({ success: true }), { status: 200 });
}