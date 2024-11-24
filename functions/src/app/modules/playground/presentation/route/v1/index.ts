import {Router} from "express";
import {PlaygroundController} from "../../controller/playground.controller";

const controller = new PlaygroundController();

const router = Router();

router.post("/checkout", controller.createCheckoutSession.bind(controller));
router.get("/checkout", controller.createCheckoutSession.bind(controller));

export default router;
