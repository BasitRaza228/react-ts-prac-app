export class AppError extends Error {
  constructor(message: string, public code?: string | number) {
    super(message);
    this.name = "AppError";
  }
}
