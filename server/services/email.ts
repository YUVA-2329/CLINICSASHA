export async function sendAppointmentEmail(email: string, details: any) {
  // Mock Resend Email
  console.log(`[MOCK EMAIL] Sending appointment confirmation to ${email}`);
  console.log('Details:', details);
  return { success: true };
}
