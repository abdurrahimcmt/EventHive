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
  const update = await eventService.updateEvent(id, req.body, req.user!.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Event updated successfully",
    data: update
  });
}

const deleteEvent: RequestHandler = async (req, res) => {
  const id = Number(req.params.id);
  const deleteE = await eventService.deleteEvent(id, req.user!.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Event delete successfully",
    data: null
  });
}

export const eventController = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent
}