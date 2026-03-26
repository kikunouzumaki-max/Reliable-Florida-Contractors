import { NextResponse } from 'next/server'
import * as z from 'zod'

const leadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  serviceType: z.string(),
  city: z.string(),
  description: z.string(),
  timeline: z.string(),
  budgetRange: z.string(),
  source: z.string().optional(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const validatedData = leadSchema.parse(body)

    // Log lead to console (simulating DB write)
    console.log('NEW LEAD RECEIVED:', validatedData)

    // Simulating Resend email logic
    const resendApiKey = process.env.RESEND_API_KEY
    if (resendApiKey) {
      console.log('Attempting to send email via Resend to orel@reliablefloridacontractors.com')
      // Actual implementation would use the resend package
      // Resend.emails.send({...})
    } else {
      console.log('RESEND_API_KEY not found, skipping email notification.')
    }

    return NextResponse.json({ 
      success: true, 
      message: "We'll be in touch within 2 hours" 
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.issues }, { status: 400 })
    }
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 })
  }
}
