import {Router} from "express";

import subscriptions from "../../../../subscriptions/presentation/route/v1";

const router = Router();

router.use("/:accountId/subscriptions", subscriptions);

export default router;
