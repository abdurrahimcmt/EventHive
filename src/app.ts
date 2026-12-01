import express, { request, urlencoded, type Application, type Request, type Response } from 'express';
import auth from './middleware/auth.middleware';
import { authRouter } from './modules/auth/auth.route';
import validateRequest from './middleware/validateRequest.middleware';
import error from './middleware/error.middleware';
import globalErrorHandler from './middleware/error.middleware';
import { eventRouter } from './modules/event/event.route';
import { bookingRouter } from './modules/booking/booking.route';

const app: Application = express();
app.use(express.json());
app.use(express.text());
app.use(urlencoded({ extended: true }));

app.get("/", auth(), (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    massage: "This is root route",
    data: {}
  });
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/events", eventRouter);
app.use("/api/v1/bookings", bookingRouter);

app.use(validateRequest);
app.use(globalErrorHandler);
export default app