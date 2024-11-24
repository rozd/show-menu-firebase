import {CreatePlanCommand} from "../../application/command/create-plan.command";
import {
  ActivatePlanCommand
} from "../../application/command/activate-plan.command";
import {
  DeactivatePlanCommand
} from "../../application/command/deactivate-plan.command";
import {Request, Response} from "express";
import {CreatePlanRequest} from "../../application/dto/create-plan.request.dto";
import {PlanMapper} from "../../application/mapper/plan.mapper";
import {PlanId} from "../../domain/entity/plan.entity";
import {FetchPlanCommand} from "../../application/command/fetch-plan.command";
import {validate} from "class-validator";
import {UpdatePlanRequest} from "../../application/dto/update-plan.request.dto";
import {UpdatePlanCommand} from "../../application/command/update-plan.command";
import {
  AddPlanFeatureCommand
} from "../../application/command/add-plan-feature.command";
import {
  RemovePlanFeatureCommand
} from "../../application/command/remove-plan-feature.command";
import {PlanFeatureDTO} from "../../application/dto/plan-feature.dto";
import {FeatureId} from "../../domain/entity/feature.entity";

export class PlanController {

  constructor(
    private readonly mapper: PlanMapper,
    private readonly fetchPlanCommandGenerator: () => FetchPlanCommand,
    private readonly createPlanCommandGenerator: () => CreatePlanCommand,
    private readonly updatePlanCommandGenerator: () => UpdatePlanCommand,
    private readonly activatePlanCommandGenerator: () => ActivatePlanCommand,
    private readonly deactivatePlanCommandGenerator: () => DeactivatePlanCommand,
    private readonly addPlanFeatureCommandGenerator: () => AddPlanFeatureCommand,
    private readonly removePlanFeatureCommandGenerator: () => RemovePlanFeatureCommand,
  ) {
  }

  async fetch(req: Request, res: Response): Promise<void> {
    if (!req.params.id) {
      res.status(400).json({error: "Plan ID is required"});
      return;
    }
    try {
      const id = new PlanId(req.params.id);
      const command = this.fetchPlanCommandGenerator();
      const plan = await command.execute(id);
      res.send(this.mapper.toResponse(plan));
    } catch (error) {
      res.status(400).json({error: error});
    }
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const dto = new CreatePlanRequest(req.body);
      const errors = await validate(dto);
      if (errors.length > 0) {
        res.status(400).json({error: errors});
        return;
      }
      const command = this.createPlanCommandGenerator();
      const feature = await command.execute(dto.toProps());
      res.send(this.mapper.toResponse(feature));
    } catch (error) {
      res.status(400).json({error: error});
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    if (!req.params.id) {
      res.status(400).json({error: "Plan ID is required"});
      return;
    }
    try {
      const id = new PlanId(req.params.id);
      const dto = new UpdatePlanRequest(req.body);
      const errors = await validate(dto);
      if (errors.length > 0) {
        res.status(400).json({error: errors});
        return;
      }
      const command = this.updatePlanCommandGenerator();
      const feature = await command.execute(id, dto.toProps());
      res.send(this.mapper.toResponse(feature));
    } catch (error) {
      res.status(400).json({error: error});
    }
  }

  async activate(req: Request, res: Response): Promise<void> {
    if (!req.params.id) {
      res.status(400).json({error: "Plan ID is required"});
      return;
    }
    try {
      const id = new PlanId(req.params.id);
      const command = this.activatePlanCommandGenerator();
      await command.execute(id);
      res.send();
    } catch (error) {
      res.status(400).json({error: error});
    }
  }

  async deactivate(req: Request, res: Response): Promise<void> {
    if (!req.params.id) {
      res.status(400).json({error: "Plan ID is required"});
      return;
    }
    try {
      const id = new PlanId(req.params.id);
      const command = this.deactivatePlanCommandGenerator();
      await command.execute(id);
      res.send();
    } catch (error) {
      res.status(400).json({error: error});
    }
  }

  async addFeature(req: Request, res: Response): Promise<void> {
    if (!req.params.id) {
      res.status(400).json({error: "Plan ID is required"});
      return;
    }
    try {
      const id = new PlanId(req.params.id);
      const dto = new PlanFeatureDTO(req.body);
      const errors = await validate(dto);
      if (errors.length > 0) {
        res.status(400).json({error: errors});
        return;
      }
      const command = this.addPlanFeatureCommandGenerator();
      const feature = await command.execute(id, dto.toPlanFeature());
      res.send(this.mapper.toResponse(feature));
    } catch (error) {
      res.status(400).json({error: error});
    }
  }

  async removeFeature(req: Request, res: Response): Promise<void> {
    if (!req.params.id) {
      res.status(400).json({error: "Plan ID is required"});
      return;
    }
    if (!req.params.featureId) {
      res.status(400).json({error: "Feature ID is required"});
      return;
    }
    try {
      const id = new PlanId(req.params.id);
      const featureId = new FeatureId(req.params.featureId);
      const command = this.removePlanFeatureCommandGenerator();
      await command.execute(id, featureId);
      res.send();
    } catch (error) {
      res.status(400).json({error: error});
    }
  }
}
