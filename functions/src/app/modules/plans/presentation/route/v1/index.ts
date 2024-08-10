import {Router} from "express";
import * as context from "../../../../../core/context";
import {FeatureController} from "../../controller/feature.controller";
import {
  DeleteFeatureCommand
} from "../../../application/command/delete-feature.command";
import {
  FetchFeatureCommand
} from "../../../application/command/fetch-feature.command";
import {
  CreateFeatureCommand
} from "../../../application/command/create-feature.command";
import {
  UpdateFeatureCommand
} from "../../../application/command/update-feature.command";
import {PlanController} from "../../controller/plan.controller";
import {
  DeactivatePlanCommand
} from "../../../application/command/deactivate-plan.command";
import {
  CreatePlanCommand
} from "../../../application/command/create-plan.command";
import {
  ActivatePlanCommand
} from "../../../application/command/activate-plan.command";
import {
  FetchPlanCommand
} from "../../../application/command/fetch-plan.command";

const router = Router();

const controller = new PlanController(
  context.planMapper,
  () => new FetchPlanCommand(context.fetchPlanUseCase),
  () => new CreatePlanCommand(context.createPlanUseCase),
  () => new ActivatePlanCommand(context.activatePlanUseCase),
  () => new DeactivatePlanCommand(context.deactivatePlanUseCase),
);

const featureController = new FeatureController(
  context.featureMapper,
  () => new DeleteFeatureCommand(context.deleteFeatureUseCase),
  () => new FetchFeatureCommand(context.fetchFeatureUseCase),
  () => new CreateFeatureCommand(context.createFeatureUseCase),
  () => new UpdateFeatureCommand(context.updateFeatureUseCase),
);

router.post("/", controller.create.bind(controller));
router.get("/:id", controller.fetch.bind(controller));
router.put("/:id/activate", controller.activate.bind(controller));
router.put("/:id/deactivate", controller.deactivate.bind(controller));

router.post("/features", featureController.create.bind(featureController));
router.put("/features/:featureId", featureController.update.bind(featureController));
router.get("/features/:featureId", featureController.create.bind(featureController));
router.put("/features/:featureId/delete", controller.activate.bind(controller));

export default router;
