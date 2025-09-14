export async function createBooking(booking: {
  name: string
  email: string
  phone?: string
  service: string
  date: string
  time: string
  message?: string
  status: string
}) {
  console.log("Booking created:", booking)
  // In a real implementation, you would save the booking to a database here.
  return booking
}
