import {Router} from "express";
import context from "../../../../../core/context";
import {
  CheckoutSessionController
} from "../../controller/checkout-session.controller";
import {
  CancelPurchaseCommand
} from "../../../../subscriptions/application/command/cancel-purchase.command";

const router = Router({
  mergeParams: true,
});

const controller = new CheckoutSessionController(
  () => new CancelPurchaseCommand(
    context().cancelPurchaseUseCaseFactory
  )
);

router.delete("/:orderId", controller.cancel.bind(controller));

export default router;
