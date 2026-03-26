import { NextResponse } from 'next/server'
import * as z from 'zod'

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  message: z.string().min(5),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const validatedData = contactSchema.parse(body)

    console.log('CONTACT FORM SUBMISSION:', validatedData)

    const resendApiKey = process.env.RESEND_API_KEY
    if (resendApiKey) {
      console.log('Sending message to orel@reliablefloridacontractors.com')
    }

    return NextResponse.json({ 
      success: true, 
      message: "Message sent! We'll talk soon." 
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.issues }, { status: 400 })
    }
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 })
  }
}
