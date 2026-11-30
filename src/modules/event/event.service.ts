import AppError from "../../utils/AppError";
import { eventRepository } from "./event.repository";
import type { createEventOutput } from "./event.validation";

const createEvent = async (payload: createEventOutput, id: number) => {
  const result = await eventRepository.createEvent(payload, id)
  return result;
}

const getAllEvents = async () => {
  const events = await eventRepository.getAllEvents();
  return events;
}

const getEventById = async (id: number) => {
  const event = await eventRepository.getEventById(id);
  if (!event) {
    throw new AppError("Event not Found", 404);
  }
  return event;
}
export const eventService = {
  createEvent,
  getAllEvents,
  getEventById,
}