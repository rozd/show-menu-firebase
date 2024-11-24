import {WoopsError} from "woops/lib/WoopsError";
import {Woops} from "woops/lib/Woops";
import {
  ArgumentInvalidException,
  ArgumentNotProvidedException,
  ArgumentOutOfRangeException,
  ConflictException,
  ExceptionBase,
  InternalServerErrorException,
  NotFoundException
} from "../../../lib/exceptions";

export function woopsify(error: any): WoopsError {
  if (error instanceof WoopsError) {
    return error;
  }
  if (error instanceof ExceptionBase) {
    return exceptionToWoopsError(error);
  }
  return WoopsError.woopsify(error);
}

function exceptionToWoopsError(exception: ExceptionBase): WoopsError {
  if (exception instanceof ArgumentInvalidException) {
    return Woops.badRequest(exception.message, exception);
  } else if (exception instanceof ArgumentNotProvidedException) {
    return Woops.badRequest(exception.message, exception);
  } else if (exception instanceof ArgumentOutOfRangeException) {
    return Woops.badRequest(exception.message, exception);
  } else if (exception instanceof NotFoundException) {
    return Woops.notFound(exception.message, exception);
  } else if (exception instanceof ConflictException) {
    return Woops.conflict(exception.message, exception);
  } else if (exception instanceof InternalServerErrorException) {
    return Woops.internal(exception.message, exception);
  } else {
    return Woops.internal(exception.message, exception);
  }
}
