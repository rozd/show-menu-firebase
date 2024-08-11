import {Request, Response} from "express";
import {log} from "firebase-functions/logger";
import {UserId} from "../../../users/domain/entity/user.entity";
import {
  PurchaseSubscriptionRequest
} from "../../application/dto/purchase-subscription.request.dto";
import {validate} from "class-validator";
import {
  PurchaseSubscriptionCommand
} from "../../application/command/purchase-subscription.command";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export class SubscriptionController {

  constructor(
    private readonly purchaseSubscriptionCommandGenerator: () => PurchaseSubscriptionCommand,
  ) {
  }

  async create(req: Request, res: Response): Promise<any> {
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
        res.status(400).json({error: errors});
        return;
      }
      const command = this.purchaseSubscriptionCommandGenerator();
      const paymentURL = await command.execute(dto.toParams(userId, accountId));
      res.send(paymentURL);
    } catch (error) {
      res.status(400).json({error: error});
    }

  }

  async cancel(req: Request, res: Response): Promise<any> {
    log("Received cancel subscription request");
    const {accountId, subscriptionId} = req.params;
    if (!accountId || !subscriptionId) {
      return res.status(400).send("Missing required parameters");
    }
    res.json("OK");
  }

}
