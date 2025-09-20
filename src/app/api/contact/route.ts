import { NextResponse } from "next/server";
import { Resend } from "resend";
const resend=new Resend(process.env.RESEND_API_KEY)
export async function POST(req:Request){
    try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }
    await resend.emails.send({
      from: "Varun <onboarding@resend.dev>",
      to: "varunkumarsunkaraboina@gmail.com",
      subject: `New message from ${name}: ${subject}`,
      html: `
        <h2>New Message</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b><br/>${message}</p>
        `,
      headers: {
        "Reply-To": email, // 👈 recruiter’s email goes here
    },
    });
     return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }

}