import AppError from "../../utils/AppError";
import { bookingRepository } from "./booking.repository";
import type { CreateBookingInput } from "./booking.validation";

const createBooking = async (attendeeId: number, payload: CreateBookingInput) => {

  const { event_id, tickets_booked } = payload;

  return await bookingRepository.withTransaction(async (client) => {

    const event = await bookingRepository.getEventByIdForUpdate(
      client,
      event_id
    );

    if (!event) {
      throw new AppError("Event not found", 404);
    }


    if (event.organizer_id === attendeeId) {
      throw new AppError("You cannot book your own event", 403);
    }

    if (new Date(event.date).getTime() <= Date.now()) {
      throw new AppError("Cannot book an event that has already started", 400);
    }

    if (event.available_seats < tickets_booked) {
      throw new AppError("Not enough available seats", 400);
    }


    const totalPrice = Number(
      (Number(event.price) * tickets_booked).toFixed(2)
    );

    await bookingRepository.updateAvailableSeats(
      client,
      event_id,
      tickets_booked
    );

    const booking = await bookingRepository.createBooking(
      client,
      attendeeId,
      event_id,
      tickets_booked,
      totalPrice
    );

    return booking;
  });
};

const getUserBookings = async (userid: number) => {
  const bookings = await bookingRepository.getUserBookings(userid);
  return bookings;
}

const cancelBooking = async (bookingId: number, attendeeId: number) => {
  return await bookingRepository.withTransaction(async (client) => {
    const booking = await bookingRepository.getBookingById(client, bookingId);
    if (!booking) {
      throw new AppError("Booking not found", 404);
    }
    if (booking.attendee_id !== attendeeId) {
      throw new AppError("You are not authorized to cancel this booking", 403);
    }
    if (booking.status === "cancelled") {
      throw new AppError("Booking is already cancelled", 409);
    }
    const event = await bookingRepository.getEventByIdForUpdate(
      client,
      booking.event_id
    );

    if (new Date(event.date).getTime() <= Date.now()) {
      throw new AppError("Cannot cancel booking after the event has started", 400);
    }
    const cancelledBooking = await bookingRepository.updateBookingStatus(client, bookingId);
    await bookingRepository.restoreAvailableSeats(client, booking.event_id, booking.tickets_booked);

    return cancelledBooking;
  });
};

export const bookingService = {
  createBooking,
  getUserBookings,
  cancelBooking
};
