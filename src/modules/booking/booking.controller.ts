import type { RequestHandler } from "express";
import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendResponse";
import AppError from "../../utils/AppError";

const createBooking: RequestHandler = async (req, res) => {
  const result = await bookingService.createBooking(req.user!.id, req.body);
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Tickets booked successfullly",
    data: result
  });
}

const getUserBookings: RequestHandler = async (req, res) => {
  const result = await bookingService.getUserBookings(req.user!.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Bookings retrieved successfullly",
    data: result
  });
}

const cancelBooking: RequestHandler = async (req, res) => {
  const bookingId = Number(req.params.id);
  if (!Number.isInteger(bookingId) || bookingId <= 0) {
    throw new AppError("Invalid booking ID", 400);
  }
  const attendeeId = req.user!.id;
  const result = await bookingService.cancelBooking(bookingId, attendeeId);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Booking cancelled successfully",
    data: result
  });
};

export const bookingController = {
  createBooking,
  getUserBookings,
  cancelBooking
}

