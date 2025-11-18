import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, email, phone, service, therapist, preferredTime, message } = body

    // Validate required fields
    if (!name || !email || !service) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // In a real application, you would:
    // 1. Send an email to the clinic admin
    // 2. Store the booking request in a database
    // 3. Integrate with a booking system (Calendly, Simple Practice, etc.)
    // 4. Send a confirmation email to the client
    
    // For now, we'll just log it and return success
    console.log('Booking request:', {
      name,
      email,
      phone,
      service,
      therapist,
      preferredTime,
      message,
      timestamp: new Date().toISOString()
    })

    // Example: If you want to use an email service, uncomment and configure:
    /*
    const emailService = require('@sendgrid/mail')
    emailService.setApiKey(process.env.SENDGRID_API_KEY)
    
    await emailService.send({
      to: 'admin@healingminds.com',
      from: 'noreply@healingminds.com',
      subject: `New Booking Request from ${name}`,
      html: `
        <h2>New Booking Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Therapist:</strong> ${therapist || 'Any available'}</p>
        <p><strong>Preferred Time:</strong> ${preferredTime || 'Not specified'}</p>
        <p><strong>Message:</strong></p>
        <p>${message || 'No additional message'}</p>
      `
    })
    */

    return NextResponse.json(
      { 
        success: true,
        message: 'Your booking request has been received. We will contact you soon to confirm your appointment.' 
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing booking request:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

