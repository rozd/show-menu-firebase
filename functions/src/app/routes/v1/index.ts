import {Router} from "express";

import echo from "../../modules/echo/presentation/route/v1";
import playground from "../../modules/playground/presentation/route/v1";
import accounts from "../../modules/accounts/presentation/route/v1";
import plans from "../../modules/plans/presentation/route/v1";
import authenticate from "../../core/middleware/authenticate";
import authorize from "../../core/middleware/authorize";

const router = Router();

router.use("/echo", echo);
router.use("/playground", playground);


router.use(authenticate());

router.use("/accounts", accounts);

router.use(authorize({isAdminRequired: true}));

router.use("/plans", plans);

export default router;
