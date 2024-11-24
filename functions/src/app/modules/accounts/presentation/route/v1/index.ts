import {Router} from "express";

import subscriptions from "../../../../subscriptions/presentation/route/v1";
import purchases from "../../../../purchases/presentation/route/v1";

const router = Router();

router.use("/:accountId/subscriptions", subscriptions);

router.use("/:accountId/purchases", purchases);

export default router;
