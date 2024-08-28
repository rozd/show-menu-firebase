import {Request, Response} from "express";
import {
  CancelPurchaseCommand
} from "../../../subscriptions/application/command/cancel-purchase.command";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {OrderId} from "../../../subscriptions/domain/entity/order.entity";
import {woopsify} from "../../../../core/exceptions/woopsify";

export class CheckoutSessionController {

  constructor(
    private readonly cancelPurchaseCommandGenerator: () => CancelPurchaseCommand,
  ) {
  }

  async cancel(req: Request, res: Response): Promise<any> {
    const accountId = AccountId.maybeFromString(req.params.accountId);
    if (!accountId) {
      return res.status(400).send("Missing required parameters");
    }

    const orderId = OrderId.maybeFromString(req.params.orderId);
    if (!orderId) {
      return res.status(400).send("Missing required parameters");
    }

    try {
      const command = this.cancelPurchaseCommandGenerator();
      await command.execute(accountId, orderId);
      res.send("OK");
    } catch (error) {
      res.woops?.send(woopsify(error));
    }

  }

}
