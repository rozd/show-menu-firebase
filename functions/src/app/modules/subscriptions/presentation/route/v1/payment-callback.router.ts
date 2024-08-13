import {Router} from "express";
import {
  PaymentCallbackController
} from "../../controller/payment-callback.controller";
import {
  PaymentStatusHandler
} from "../../../application/handler/payment-status.handler";
import * as context from "../../../../../core/context";

const paymentCallbackRouter = Router();

const controller = new PaymentCallbackController(
  () => new PaymentStatusHandler(
    context.paymentStatusRepository,
  ),
);

paymentCallbackRouter.post("/", controller.handle.bind(controller));

export default paymentCallbackRouter;
