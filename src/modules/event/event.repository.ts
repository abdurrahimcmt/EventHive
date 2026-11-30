import { pool } from "../../config/db";
import type { createEventInput } from "./event.validation";



const createEventIntoDb = async (eventData: createEventInput, organizer_id: number) => {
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
    [title, description, category, date, location, total_seats, price, organizer_id]
  );
  return result.rows[0];
}
export const eventRepository = {
  createEventIntoDb
}