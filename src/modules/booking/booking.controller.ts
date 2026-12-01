import type { RequestHandler } from "express";
import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendResponse";

const createBooking: RequestHandler = async (req, res) => {
  const result = await bookingService.createBooking(req.user?.id, req.body);
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Tickets booked successfullly",
    data: result
  });
}

const getUserBookings: RequestHandler = async (req, res) => {
  const result = await bookingService.getUserBookings(req.user?.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Bookings retrieved successfullly",
    data: result
  });
}

export const bookingController = {
  createBooking,
  getUserBookings
}

