import {Router} from "express";
import * as context from "../../../../../core/context";
import {FeatureController} from "../../controller/feature.controller";
import {
  CreateFeatureCommand
} from "../../../application/command/create-feature.command";
import {
  UpdateFeatureCommand
} from "../../../application/command/update-feature.command";

const router = Router();

// const controller = new PlansController(
//   () => CreatePlanCommand.new(
//     context.createFeatureUseCase
//   )
// );

const featureController = new FeatureController(
  context.featureMapper,
  () => new CreateFeatureCommand(context.createFeatureUseCase),
  () => new UpdateFeatureCommand(context.updateFeatureUseCase),
);

// router.post("/", controller.createPlan.bind(controller));

router.post("/features", featureController.create.bind(featureController));
router.put("/features/:featureId", featureController.update.bind(featureController));

export default router;
