export interface ValidationErrorDetail {
  field: string;
  message: string;
}

class AppError extends Error {
  statusCode: number;
  errors?: ValidationErrorDetail[];

  constructor(
    message: string,
    statusCode: number,
    errors?: ValidationErrorDetail[]
  ) {
    super(message);

    this.statusCode = statusCode;
    this.errors = errors as ValidationErrorDetail[];

    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;