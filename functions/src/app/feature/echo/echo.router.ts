import {Router as createRouter} from "express";
import {EchoController} from "./echo.controller";

const router = createRouter();

const controller = new EchoController();

router.get("/hello", controller.hello);
router.post("/hello", controller.hello);
router.patch("/hello", controller.hello);
router.put("/hello", controller.hello);
router.delete("/hello", controller.hello);

export default router;
