import {Request, Response} from "express";
import {
  ExpressControllerBase
} from "../../../../core/express/express.controller.base";
import {Feature, FeatureId} from "../../domain/entity/feature.entity";
import {FeatureModel} from "../../infrastructure/model/feature.model";
import {FeatureResponse} from "../../application/dto/feature.response.dto";
import {FeatureMapper} from "../../application/mapper/feature.mapper";
import {
  CreateFeatureRequest
} from "../../application/dto/create-feature.request.dto";
import {
  CreateFeatureCommand
} from "../../application/command/create-feature.command";
import {
  UpdateFeatureCommand
} from "../../application/command/update-feature.command";
import {
  UpdateFeatureRequest
} from "../../application/dto/update-feature.request.dto";

export class FeatureController extends ExpressControllerBase<
  Feature,
  FeatureModel,
  FeatureResponse
>{
  constructor(
    mapper: FeatureMapper,
    private readonly createFeatureCommandGenerator: () => CreateFeatureCommand,
    private readonly updateFeatureCommandGenerator: () => UpdateFeatureCommand,
  ) {
    super(mapper);
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const dto: CreateFeatureRequest = req.body;
      const command = this.createFeatureCommandGenerator();
      const feature = await command.execute(dto);
      res.send(this.mapper.toResponse(feature));
    } catch (error) {
      res.status(400).json({error: error});
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    if (!req.params.featureId) {
      res.status(400).json({error: "Feature ID is required"});
      return;
    }

    const featureId = new FeatureId(req.params.featureId);
    try {
      const dto: UpdateFeatureRequest = req.body;
      const command = this.updateFeatureCommandGenerator();
      const feature = await command.execute(featureId, dto);
      res.send(this.mapper.toResponse(feature));
    } catch (error) {
      res.status(400).json({error: error});
    }
  }

}
