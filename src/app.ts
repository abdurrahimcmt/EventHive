import express, { request, urlencoded, type Application, type Request, type Response } from 'express';

const app: Application = express();

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    massage: "This is root route",
    data: {}
  });
});

export default app