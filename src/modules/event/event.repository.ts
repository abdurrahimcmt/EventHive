import { pool } from "../../config/db";
import type { createEventInput } from "./event.validation";



const createEvent = async (eventData: createEventInput, organizerId: number) => {
  const { title, description, category, date, location, total_seats, price } = eventData;
  const result = await pool.query(
    `INSERT INTO events  (
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id)
     VALUES ($1, $2, $3, $4, $5, $6, $6, $7 ,$8)
     RETURNING *`,
    [title, description, category, date, location, total_seats, price, organizerId]
  );
  return result.rows[0];
}

const getAllEvents = async () => {
  const events = await pool.query(`SELECT * FROM EVENTS ORDER BY created_at DESC`);
  return events.rows;
}

const getEventById = async (id: number) => {
  const event = await pool.query(`
    SELECT e.id,
      e.title,
      e.description,
      e.category,
      e.date,
      e.location,
      e.total_seats,
      e.available_seats,
      e.price,
      e.organizer_id,
      json_build_object(
      'id', u.id,
      'name', u.name,
      'email', u.email
      ) AS organizer,
      e.created_at,
      e.updated_at
    FROM events e
    JOIN users u
    ON e.organizer_id = u.id
    WHERE e.id = $1;`, [id]);
  return event.rows[0];
}

export const eventRepository = {
  createEvent,
  getAllEvents,
  getEventById
}