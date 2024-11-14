import {Request, Response} from "express";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {woopsify} from "../../../../core/exceptions/woopsify";
import {
  CancelPurchaseCommand
} from "../../application/command/cancel-purchase.command";
import {InvoiceId} from "../../../subscriptions/domain/entity/invoice.entity";
import {log} from "firebase-functions/logger";
import {UserId} from "../../../users/domain/entity/user.entity";
import {
  PurchaseSubscriptionRequest
} from "../../application/dto/purchase-subscription.request.dto";
import {validate} from "class-validator";
import {
  PurchaseSubscriptionCommand
} from "../../application/command/purchase-subscription.command";

export class PurchaseController {

  constructor(
    private readonly purchaseSubscriptionCommandGenerator: () => PurchaseSubscriptionCommand,
    private readonly cancelPurchaseCommandGenerator: () => CancelPurchaseCommand,
  ) {
  }


  async purchase(req: Request, res: Response): Promise<any> {
    log("Received create subscription request");
    const accountId = AccountId.maybeFromString(req.params.accountId);
    if (!accountId) {
      return res.status(400).send("Missing required parameters");
    }

    const userId = UserId.maybeFromString(req.user?.uid);
    if (!userId) {
      return res.status(401).send("Unauthorized");
    }

    try {
      const dto = new PurchaseSubscriptionRequest(req.body);
      const errors = await validate(dto);
      if (errors.length > 0) {
        res.woops?.badData("Invalid", errors);
        return;
      }
      const command = this.purchaseSubscriptionCommandGenerator();
      const paymentURL = await command.execute(dto.toParams(userId, accountId));
      res.send(paymentURL);
    } catch (error) {
      res.woops?.send(woopsify(error));
    }

  }

  async cancel(req: Request, res: Response): Promise<any> {
    const accountId = AccountId.maybeFromString(req.params.accountId);
    if (!accountId) {
      return res.status(400).send("Missing required parameters");
    }

    const invoiceId = InvoiceId.maybeFromString(req.params.invoiceId);
    if (!invoiceId) {
      return res.status(400).send("Missing required parameters");
    }

    try {
      const command = this.cancelPurchaseCommandGenerator();
      await command.execute(accountId, invoiceId);
      res.send("OK");
    } catch (error) {
      res.woops?.send(woopsify(error));
    }

  }

}
