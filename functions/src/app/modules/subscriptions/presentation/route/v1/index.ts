import {Router} from "express";
import {SubscriptionController} from "../../controller/subscription.controller";

const router = Router({
  mergeParams: true,
});

const controller = new SubscriptionController();

router.delete("/:subscriptionId", controller.cancel.bind(controller));

export default router;
