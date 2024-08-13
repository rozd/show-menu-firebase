import {Request, Response} from "express";
import {
  PaymentStatusHandler
} from "../../application/handler/payment-status.handler";
import {log} from "firebase-functions/logger";
import {
  PaymentStatusInfrastructureEvent
} from "../../infrastructure/event/payment-status.infrastructure-event";

export class PaymentCallbackController {

  constructor(
    private readonly paymentStatusHandlerGenerator: () => PaymentStatusHandler
  ) {}

  async handle(
    req: Request,
    res: Response,
  ): Promise<any> {
    log("Received payment callback");
    try {
      const handler = this.paymentStatusHandlerGenerator();
      await handler.handle(new PaymentStatusInfrastructureEvent({
        params: req.body,
      }));
      res.send("OK");
    } catch (e) {
      log("Error handling payment callback", e);
      res.status(500).send("Internal server error");
    }
  }

}
