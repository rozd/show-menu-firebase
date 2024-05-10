import {Request, Response} from "express";
import {logger} from "firebase-functions";

/**
 * A controller for the echo feature.
 * @param {Request} req The request object.
 * @param {Response} res The response object.
 */
export class EchoController {
  public hello = async (
    req: Request,
    res: Response
  ): Promise<Response> => {
    logger.info("Hello from Firebase!", {structuredData: true});
    return res.send("Hello from Firebase!");
  };
}
