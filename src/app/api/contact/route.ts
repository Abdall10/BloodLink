// src/app/api/contact/route.ts
import { NextResponse } from 'next/server';
import { sendEmail } from '@/utils/sendEmail'; // لاحظ استدعاء الفنكشن

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ message: "All fields are required." }, { status: 400 });
    }

    await sendEmail({
      to: process.env.EMAIL_USER!, // بريدك أنت
      subject: `New Contact Message from ${name}`,
      html: `
        <h2>New Contact Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong><br>${message}</p>
      `,
    });

    return NextResponse.json({ message: "Message received. Thank you!" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Something went wrong." }, { status: 500 });
  }
}
