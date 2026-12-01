import { pool } from "../../config/db";

const sumConfirmBookingEvents = async (eventId: number) => {
  const count = await pool.query(`
    SELECT COALESCE(SUM(tickets_booked), 0) as count FROM bookings WHERE event_id = $1
     and status = 'confirmed'
    `, [eventId]);
  return count.rows[0];
}

const countConfirmBookingEvents = async (eventId: number) => {
  const count = await pool.query(`
    SELECT count(*) as count FROM bookings WHERE event_id = $1
     and status = 'confirmed'
    `, [eventId]);
  return count.rows[0];
}
export const bookingRepository = {
  sumConfirmBookingEvents,
  countConfirmBookingEvents
}