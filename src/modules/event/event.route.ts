import { Router } from "express";
import { eventController } from "./event.controller";
import validateRequest from "../../middleware/validateRequest.middleware";
import { createEventValidationSchema, updateEventValidationSchema } from "./event.validation";
import auth from "../../middleware/auth.middleware";

const router = Router();
router.post(
  "/",
  auth("organizer"),
  validateRequest(createEventValidationSchema),
  eventController.createEvent
);

router.get("/", eventController.getAllEvents);

router.get("/:id", eventController.getEventById);

router.patch("/:id",
  auth("organizer"),
  validateRequest(updateEventValidationSchema),
  eventController.updateEvent)

router.delete("/:id",
  auth("organizer"),
  eventController.deleteEvent)

export const eventRouter = router;