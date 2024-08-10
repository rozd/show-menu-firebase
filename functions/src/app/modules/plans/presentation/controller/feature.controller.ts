import {Request, Response} from "express";
import {
  ExpressControllerBase
} from "../../../../core/express/express.controller.base";
import {Feature, FeatureId} from "../../domain/entity/feature.entity";
import {FeatureModel} from "../../infrastructure/model/feature.model";
import {FeatureResponse} from "../../application/dto/feature.response.dto";
import {FeatureMapper} from "../../application/mapper/feature.mapper";
//import {FeatureProps} from "../../domain/entity/feature.props";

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

import {
  FetchFeatureCommand
} from "../../application/command/fetch-feature.command";
import {
  DeleteFeatureCommand
} from "../../application/command/delete-feature.command";


export class FeatureController extends ExpressControllerBase<
  Feature,
  FeatureModel,
  FeatureResponse
>{
  constructor(
    mapper: FeatureMapper,
    private readonly deleteFeatureCommandGenerator: () => DeleteFeatureCommand,
    private readonly fetchFeatureCommandGenerator: () => FetchFeatureCommand,
    private readonly createFeatureCommandGenerator: () => CreateFeatureCommand,
    private readonly updateFeatureCommandGenerator: () => UpdateFeatureCommand,
  ) {
    super(mapper);
  }



  async delete(req: Request, res: Response): Promise<void> {
    const featureId = req.params.featureId;

    if (!req.params.featureId) {
      res.status(400).json({ error: "Feature ID is required" });
      return;
    }

    try {
      const feature = { id: featureId } as any;
      //const feature = new Feature(featureProps);
      const command = this.deleteFeatureCommandGenerator();
      const feature_res = await command.execute(feature);
      //res.status(200).send(this.mapper.toResponse(feature));
      if (feature_res) {
        res.status(200).json({ message: "Feature deleted successfully" });
      } else {
        res.status(404).json({ error: "Feature not found" });
      }
    } catch (error) {
      res.status(500).json({error: error});
    }
  }

  async fetch(req: Request, res: Response): Promise<void> {
    if (!req.params.featureId) {
      res.status(400).json({error: "Feature ID is required"});
      return;
    }
    try {
      const id = new FeatureId(req.params.featureId);
      const command = this.fetchFeatureCommandGenerator();
      const feature = await command.execute(id);
      res.send(this.mapper.toResponse(feature));
    } catch (error) {
      res.status(400).json({error: error});
    }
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
