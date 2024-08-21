import {
  ExceptionBase,
  InternalServerErrorException
} from "../../../lib/exceptions";

export function toInternalServerErrorExceptionIfUnknown(
  error: any,
  metadata: any
): ExceptionBase {
  if (error instanceof ExceptionBase) {
    return error
  }
  return new InternalServerErrorException(
    "An unknown error occurred",
    error,
    metadata,
  );
}
