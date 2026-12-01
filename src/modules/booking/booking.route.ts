import { Router } from "express";
import { bookingController } from "./booking.controller";
import validateRequest from "../../middleware/validateRequest.middleware";
import { createBookingValidationSchema } from "./booking.validation";
import auth from "../../middleware/auth.middleware";

const router = Router();
router.post(
  "/",
  auth("attendee", "organizer"),
  validateRequest(createBookingValidationSchema),
  bookingController.createBooking);

router.get(
  "/",
  auth(),
  bookingController.getUserBookings);


router.patch(
  "/:id/cancel",
  auth(),
  bookingController.cancelBooking);

export const bookingRouter = router