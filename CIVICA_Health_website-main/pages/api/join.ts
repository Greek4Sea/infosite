// pages/api/join.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  const { name, email, clinic } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USERNAME,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Civica Pilot Signup" <${process.env.SMTP_USERNAME}>`,
      to: ['rktownsley@ucdavis.edu', 'pagkratis@gmail.com'],
      subject: 'New Pilot Signup',
      text: `Name: ${name}\nEmail: ${email}\nClinic: ${clinic || 'N/A'}`,
    });

    return res.status(200).json({ message: 'Signup received' });
  } catch (error) {
    console.error('Pilot join error:', error);
    return res.status(500).json({ message: 'Failed to send email' });
  }
}
