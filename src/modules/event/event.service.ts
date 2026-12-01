import type { Request } from "express";
import AppError from "../../utils/AppError";
import { bookingRepository } from "../booking/booking.repository";
import { eventRepository } from "./event.repository";
import type { createEventOutput, updateEventOutput } from "./event.validation";
import { Result } from 'pg';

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

const updateEvent = async (id: number, payload: updateEventOutput, userId: number) => {

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event ID", 400);
  }
  const event = await eventService.getEventById(id);
  if (!event) {
    throw new AppError("Event not found", 404);
  }
  if (event.organizer_id !== userId) {
    throw new AppError("Organizer isn't the event owner.", 403);
  }

  const { total_seats } = payload;
  if (total_seats !== undefined) {
    const sold = await bookingRepository.sumConfirmBookingEvents(id);
    if (total_seats < sold.count) {
      throw new AppError("Invalid total seats number", 400);
    }
    const available_seats = total_seats - sold.count;
    return await eventRepository.updateEvent(id, payload, available_seats);
  }
  return await eventRepository.updateEvent(id, payload);
}

const deleteEvent = async (id: number, userId: number) => {
  console.log("delete Service")
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event ID", 400);
  }
  const event = await eventRepository.getEventById(id);
  if (!event) {
    throw new AppError("Event not found", 404);
  }
  if (event.organizer_id !== userId) {
    throw new AppError("Organizer isn't the event owner", 403);
  }

  const confirmBooking = await bookingRepository.countConfirmBookingEvents(id);
  if (confirmBooking.count > 0) {
    throw new AppError("Event has confirmed bookings", 400);
  }

  const result = await eventRepository.deleteEvent(id);
  return result.rows[0];
}

export const eventService = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent
}