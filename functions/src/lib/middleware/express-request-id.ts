import {Request, Response} from "express";

import {randomUUID} from "crypto";

function generateRandomUUID(_: Request): string {
  return randomUUID();
}

export default function requestId({
  generator = generateRandomUUID,
  headerName = "X-Request-ID",
} = {}) {
  return function (request: Request, response: Response, next: Function) {
    const oldValue = request.get(headerName);
    const id = oldValue === undefined ? generator(request) : oldValue;

    response.set(headerName, id);

    request.requestId = id;

    next();
  };
}

declare module "express-serve-static-core" {
  interface Request {
    requestId?: string;
  }
}
