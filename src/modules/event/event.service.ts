import AppError from "../../utils/AppError";
import { bookingRepository } from "../booking/booking.repository";
import { eventRepository } from "./event.repository";
import type { createEventOutput, updateEventOutput } from "./event.validation";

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

const updateEvent = async (id: number, payload: updateEventOutput) => {
  const { total_seats } = payload;
  if (total_seats !== undefined) {
    const sold = await bookingRepository.countConfirmBookingEvents(id);
    if (total_seats < sold.count) {
      throw new AppError("The input for the total number of seats is invalid.", 400);
    }
    const available_seats = total_seats - sold.count;
    return await eventRepository.updateEvent(id, payload, available_seats);
  }
  return await eventRepository.updateEvent(id, payload);
}

export const eventService = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent
}