import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const { name, email, company, message } = body

    const data = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "allenliu351@gmail.com",
      subject: `New Inquiry From ${name}`,
      html: `
        <h2>New Inquiry</h2>

        <p><strong>Name:</strong> ${name}</p>

        <p><strong>Email:</strong> ${email}</p>

        <p><strong>Company:</strong> ${company}</p>

        <p><strong>Message:</strong></p>

        <p>${message}</p>
      `,
    })

    return Response.json(data)

  } catch (error) {
    return Response.json({ error })
  }
}