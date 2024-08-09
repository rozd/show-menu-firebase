import {NextFunction, Request, Response} from "express";
import * as admin from "firebase-admin";

export default function authorize({
  isAdminRequired = false,
}) {
  return async function (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<any> {
    if (!request.user) {
      return response.status(401).send("Unauthorized");
    }

    if (!isAdminRequired) {
      next();
      return;
    }

    try {
      const user = await admin.auth().getUser(request.user?.uid);
      if (user.customClaims && user.customClaims.admin === true) {
        next();
      } else {
        return response.status(403).send("Forbidden");
      }
    } catch (error) {
      return response.status(401).send("Unauthorized");
    }
  };
}
