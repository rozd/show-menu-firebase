import {Router} from "express";
import {EchoController} from "../../controller/echo.controller";

const controller = new EchoController();

const router = Router();

router.get("/hello", controller.hello.bind(controller));
router.post("/hello", controller.hello.bind(controller));
router.patch("/hello", controller.hello.bind(controller));
router.put("/hello", controller.hello.bind(controller));
router.delete("/hello", controller.hello.bind(controller));

router.get("/echo", controller.echo.bind(controller));
router.post("/echo", controller.echo.bind(controller));
router.patch("/echo", controller.echo.bind(controller));
router.put("/echo", controller.echo.bind(controller));
router.delete("/echo", controller.echo.bind(controller));

router.get("/version", controller.version.bind(controller));
router.post("/version", controller.version.bind(controller));
router.patch("/version", controller.version.bind(controller));
router.put("/version", controller.version.bind(controller));
router.delete("/version", controller.version.bind(controller));

router.get("/environment", controller.environment.bind(controller));

export default router;
