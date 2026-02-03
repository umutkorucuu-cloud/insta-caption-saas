import twilio from 'twilio'

const accountSid = process.env.TWILIO_ACCOUNT_SID
const authToken = process.env.TWILIO_AUTH_TOKEN
const fromNumber = process.env.TWILIO_PHONE_NUMBER

// Initialize Twilio Client
const client = accountSid && authToken ? twilio(accountSid, authToken) : null;

export async function sendSMS(to: string, code: string) {
  try {
    if (!client || !fromNumber) {
      const missing = []
      if (!accountSid) missing.push('TWILIO_ACCOUNT_SID')
      if (!authToken) missing.push('TWILIO_AUTH_TOKEN')
      if (!fromNumber) missing.push('TWILIO_PHONE_NUMBER')

      console.error("❌ Twilio credentials missing:", missing.join(', '))
      return { success: false, error: `Missing Twilio configuration: ${missing.join(', ')}` }
    }

    console.log("📱 Attempting to send SMS to:", to)
    console.log("From number:", fromNumber)

    const message = await client.messages.create({
      body: `Your CaptionAI verification code is: ${code}`,
      from: fromNumber,
      to: to
    })

    console.log("✅ SMS Sent successfully! SID:", message.sid)
    return { success: true, sid: message.sid }

  } catch (error: any) {
    console.error("❌ Twilio Error Details:")
    console.error("  - Message:", error.message)
    console.error("  - Code:", error.code)
    console.error("  - Status:", error.status)
    console.error("  - Full Error:", error)

    return { success: false, error: error.message || "Failed to send SMS" }
  }
}
