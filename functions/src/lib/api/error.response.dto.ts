export class ErrorResponse {
  readonly statusCode: number;

  readonly message: string;

  readonly error: string;

  readonly correlationId: string;

  readonly subErrors?: string[];

  constructor(body: ErrorResponse) {
    this.statusCode = body.statusCode;
    this.message = body.message;
    this.error = body.error;
    this.correlationId = body.correlationId;
    this.subErrors = body.subErrors;
  }
}
