import {Request, Response} from "express";
import {log} from "firebase-functions/logger";

export class SubscriptionController {

  async cancel(req: Request, res: Response): Promise<any> {
    log("Received cancel subscription request");
    const {accountId, subscriptionId} = req.params;
    if (!accountId || !subscriptionId) {
      return res.woops?.badRequest("Missing required parameters");
    }
    res.json("OK");
  }

}
