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

export class PlanController {

  constructor(
    private readonly mapper: PlanMapper,
    private readonly fetchPlanCommandGenerator: () => FetchPlanCommand,
    private readonly createPlanCommandGenerator: () => CreatePlanCommand,
    private readonly activatePlanCommandGenerator: () => ActivatePlanCommand,
    private readonly deactivatePlanCommandGenerator: () => DeactivatePlanCommand,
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
      const dto: CreatePlanRequest = req.body;
      const command = this.createPlanCommandGenerator();
      const feature = await command.execute(dto);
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
}
