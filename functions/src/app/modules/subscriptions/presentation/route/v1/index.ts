import {Router} from "express";
import {SubscriptionController} from "../../controller/subscription.controller";
import {
  PurchaseSubscriptionCommand
} from "../../../application/command/purchase-subscription.command";
import context from "../../../../../core/context";

const router = Router({
  mergeParams: true,
});

const controller = new SubscriptionController(
  () => new PurchaseSubscriptionCommand(context().purchaseSubscriptionUseCaseFactory),
);

router.post("/", (req, res) => controller.create(req, res));
router.delete("/:subscriptionId", (req, res) => controller.cancel(req, res));

export default router;
