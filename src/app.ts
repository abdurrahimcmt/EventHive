import express, { request, urlencoded, type Application, type Request, type Response } from 'express';
import error from './middleware/error.middleware';
import auth from './middleware/auth.middleware';
import { authRouter } from './modules/auth/auth.route';
import validateRequest from './middleware/validateRequest.middleware';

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
app.use(validateRequest);
app.use(error);
export default app