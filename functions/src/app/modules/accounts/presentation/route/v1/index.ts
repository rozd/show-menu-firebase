import {Router} from "express";

import subscriptions from "../../../../subscriptions/presentation/route/v1";
import sessions
  from "../../../../orders/presentation/route/v1/checkout-session.route";

const router = Router();

router.use("/:accountId/subscriptions", subscriptions);

router.use("/:accountId/checkout-sessions", sessions);

export default router;
