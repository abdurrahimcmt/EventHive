import { pool } from "../../config/db";

const countConfirmBookingEvents = async (eventId: number) => {
  const count = await pool.query(`
    SELECT COALESCE(SUM(tickets_booked), 0) as count FROM bookings WHERE event_id = $1
     and status = 'confirmed'
    `, [eventId]);
  return count.rows[0];
}
export const bookingRepository = {
  countConfirmBookingEvents
}