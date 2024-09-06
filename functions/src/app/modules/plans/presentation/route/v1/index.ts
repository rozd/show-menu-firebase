import {Router} from "express";
import {FeatureController} from "../../controller/feature.controller";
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
import {
  UpdatePlanCommand
} from "../../../application/command/update-plan.command";
import {
  RemovePlanFeatureCommand
} from "../../../application/command/remove-plan-feature.command";
import {
  AddPlanFeatureCommand
} from "../../../application/command/add-plan-feature.command";
import context from "../../../../../core/context";

const router = Router();

const controller = new PlanController(
  context().planMapper,
  () => new FetchPlanCommand(context().fetchPlanUseCaseFactory),
  () => new CreatePlanCommand(context().createPlanUseCaseFactory),
  () => new UpdatePlanCommand(context().updatePlanUseCaseFactory),
  () => new ActivatePlanCommand(context().activatePlanUseCaseFactory),
  () => new DeactivatePlanCommand(context().deactivatePlanUseCaseFactory),
  () => new AddPlanFeatureCommand(context().addPlanFeatureUseCaseFactory),
  () => new RemovePlanFeatureCommand(context().removePlanFeatureUseCaseFactory),
);

const featureController = new FeatureController(
  context().featureMapper,
  () => new CreateFeatureCommand(context().createFeatureUseCaseFactory),
  () => new UpdateFeatureCommand(context().updateFeatureUseCaseFactory),
);

router.post("/", controller.create.bind(controller));
router.get("/:id", controller.fetch.bind(controller));
router.put("/:id", controller.update.bind(controller));
router.put("/:id/activate", controller.activate.bind(controller));
router.put("/:id/deactivate", controller.deactivate.bind(controller));
router.put("/:id/features", controller.addFeature.bind(controller));
router.delete("/:id/features/:featureId", controller.removeFeature.bind(controller));

router.post("/features", featureController.create.bind(featureController));
router.put("/features/:featureId", featureController.update.bind(featureController));

export default router;
