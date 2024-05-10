import {Router as createRouter} from "express";
import * as echo from "../../app/feature/echo";

const router = createRouter();

router.use("/echo", echo.router);

export = router;
