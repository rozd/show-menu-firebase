import {Router} from "express";

import echo from "../../modules/echo/presentation/route/v1";
import plans from "../../modules/plans/presentation/route/v1";
import playground from "../../modules/playground/presentation/route/v1";

const router = Router();

router.use("/plans", plans);

router.use("/echo", echo);
router.use("/playground", playground);

export default router;
