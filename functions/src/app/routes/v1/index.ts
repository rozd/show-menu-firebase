import {Router} from "express";

import echo from "../../modules/echo/presentation/route/v1";

const router = Router();

router.use("/echo", echo);

export default router;
