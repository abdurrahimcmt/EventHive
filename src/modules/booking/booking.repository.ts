import type { PoolClient } from "pg";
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

const withTransaction = async <T>(
  callback: (client: PoolClient) => Promise<T>
): Promise<T> => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await callback(client);

    await client.query("COMMIT");

    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

// const getEventByIdForUpdate = async (
//   client: PoolClient,
//   eventId: number
// ) => {
//   const result = await client.query(
//     `SELECT id, available_seats, date
//      FROM events
//      WHERE id = $1
//      FOR UPDATE`,
//     [eventId]
//   );

//   return result.rows[0];
// };

const getEventByIdForUpdate = async (
  client: PoolClient,
  eventId: number
) => {
  const result = await client.query(
    `SELECT *
     FROM events
     WHERE id = $1
     FOR UPDATE`,
    [eventId]
  );

  return result.rows[0];
};

const updateAvailableSeats = async (
  client: PoolClient,
  eventId: number,
  ticketsBooked: number
) => {
  const result = await client.query(
    `UPDATE events
     SET available_seats = available_seats - $1,
         updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [ticketsBooked, eventId]
  );
  return result.rows[0];
};


const createBooking = async (
  client: PoolClient,
  attendeeId: number,
  eventId: number,
  ticketsBooked: number,
  totalPrice: number
) => {
  const result = await client.query(
    `INSERT INTO bookings (
       event_id,
       attendee_id,
       tickets_booked,
       total_price,
       status
     )
     VALUES ($1, $2, $3, $4, 'confirmed')
     RETURNING *`,
    [eventId, attendeeId, ticketsBooked, totalPrice]
  );

  return result.rows[0];
};

const getUserBookings = async (userId: number) => {
  const result = await pool.query(`
    SELECT b.id,
      json_build_object(
      'id', e.id,
      'title', e.title,
      'date', e.date,
      'location', e.location
      ) AS event,
      b.tickets_booked,
      b.total_price,
      b.status,
      b.created_at
      FROM bookings b INNER JOIN events e 
      ON b.event_id = e.id
      WHERE b.attendee_id = $1
      ORDER BY b.created_at DESC
      `, [userId]);
  return result.rows;
}

const getBookingById = async (
  client: PoolClient,
  bookingId: number
) => {
  const result = await client.query(
    `SELECT
      b.id,
      b.event_id,
      b.attendee_id,
      b.tickets_booked,
      b.status,
      e.date AS event_date
    FROM bookings b
    INNER JOIN events e ON b.event_id = e.id
    WHERE b.id = $1
    FOR UPDATE OF b`,
    [bookingId]
  );

  return result.rows[0];
};

const updateBookingStatus = async (
  client: PoolClient,
  bookingId: number
) => {
  const result = await client.query(
    `UPDATE bookings
     SET status = 'cancelled',
         updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [bookingId]
  );

  return result.rows[0];
};

const restoreAvailableSeats = async (
  client: PoolClient,
  eventId: number,
  ticketsBooked: number
) => {
  const result = await client.query(
    `UPDATE events
     SET available_seats = available_seats + $1,
         updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [ticketsBooked, eventId]
  );

  return result.rows[0];
};

export const bookingRepository = {
  sumConfirmBookingEvents,
  countConfirmBookingEvents,
  withTransaction,
  getEventByIdForUpdate,
  updateAvailableSeats,
  createBooking,
  getUserBookings,
  getBookingById,
  updateBookingStatus,
  restoreAvailableSeats,
}


