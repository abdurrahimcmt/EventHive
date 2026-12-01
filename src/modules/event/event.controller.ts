import type { RequestHandler } from "express";
import sendResponse from "../../utils/sendResponse";
import { eventService } from "./event.service";
import AppError from "../../utils/AppError";

const createEvent: RequestHandler = async (req, res, next) => {
  const result = await eventService.createEvent(req.body, req.user!.id)
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Event created successfully",
    data: result
  });
}

const getAllEvents: RequestHandler = async (req, res) => {
  const events = await eventService.getAllEvents();

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Events retrieved successfully",
    data: events
  });
}

const getEventById: RequestHandler = async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event ID", 400);
  }
  const event = await eventService.getEventById(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Event retrieved successfully",
    data: event
  });
}
const updateEvent: RequestHandler = async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event ID", 400);
  }
  const event = await eventService.getEventById(id);
  if (!event) {
    throw new AppError("Event not found", 404);
  }
  if (event.organizer_id !== req.user?.id) {
    throw new AppError("Only the creator of an event is allowed to make updates to that event.", 403);
  }
  const update = await eventService.updateEvent(id, req.body);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Event updated successfully",
    data: update
  });
}
export const eventController = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent
}