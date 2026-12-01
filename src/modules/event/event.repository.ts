import { pool } from "../../config/db";
import type { createEventInput, updateEventOutput } from "./event.validation";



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

const updateEvent = async (id: number, payload: updateEventOutput, available_seats?: number) => {
  const { title, description, category, date, location, total_seats, price } = payload;
  const result = await pool.query(`
    UPDATE events SET
    title = COALESCE($1,title),
    description = COALESCE($2,description),
    category = COALESCE($3,category), 
    date = COALESCE($4,date), 
    location = COALESCE($5,location), 
    total_seats = COALESCE($6,total_seats),
    available_seats = COALESCE($9,available_seats),
    price = COALESCE($7,price),
    updated_at = NOW()
    WHERE id = $8 RETURNING *
    `, [title ?? null, description ?? null, category ?? null, date ?? null, location ?? null, total_seats ?? null, price ?? null, id, available_seats ?? null]);
  return result.rows[0];
}

const deleteEvent = async (id: number) => {
  console.log("delete repositiory");
  const result = await pool.query(
    `DELETE FROM events
     WHERE id = $1
     RETURNING *`,
    [id]
  );
  return result;
};

export const eventRepository = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent
}