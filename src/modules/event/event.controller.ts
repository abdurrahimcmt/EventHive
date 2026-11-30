import type { RequestHandler } from "express";
import { eventRepository } from "./event.repository";
import sendResponse from "../../utils/sendResponse";

const createEvent: RequestHandler = async (req, res, next) => {
  const result = await eventRepository.createEventIntoDb(req.body, req.user!.id)
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Event created successfully",
    data: result
  });
}

export const eventController = {
  createEvent
}