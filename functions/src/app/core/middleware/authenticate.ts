import {NextFunction, Request, Response} from "express";
import * as admin from "firebase-admin";
import {auth} from "firebase-admin";
import DecodedIdToken = auth.DecodedIdToken;

export default function authenticate() {
  return async function (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<any> {
    const idToken = request.headers.authorization?.split("Bearer ")[1];
    if (!idToken) {
      return response.status(401).send("Unauthorized");
    }

    try {
      request.user = await admin.auth().verifyIdToken(idToken);
      next();
    } catch (error) {
      return response.status(401).send("Unauthorized");
    }
  };
}

declare module "express-serve-static-core" {
  interface Request {
    user?: DecodedIdToken;
  }
}
