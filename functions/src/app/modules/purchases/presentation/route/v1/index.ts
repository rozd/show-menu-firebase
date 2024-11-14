import {Router} from "express";
import context from "../../../../../core/context";
import {
  PurchaseController
} from "../../controller/purchase.controller";
import {
  CancelPurchaseCommand
} from "../../../application/command/cancel-purchase.command";
import {
  PurchaseSubscriptionCommand
} from "../../../application/command/purchase-subscription.command";

const router = Router({
  mergeParams: true,
});

const controller = new PurchaseController(
  () => new PurchaseSubscriptionCommand(
    context().purchaseSubscriptionUseCaseFactory,
    context().paymentGateway,
  ),
  () => new CancelPurchaseCommand(
    context().cancelPurchaseUseCaseFactory
  )
);

router.post("/", controller.purchase.bind(controller));
router.delete("/:invoiceId", controller.cancel.bind(controller));

export default router;
