import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {Plan, PlanId} from "../../domain/entity/plan.entity";
import {PlanResponse} from "../dto/plan.response.dto";
import {PlanModel} from "../../infrastructure/model/plan.model";
import {Timestamp} from "firebase-admin/firestore";

export class PlanMapper implements Mapper<Plan, PlanModel, PlanResponse> {
  toPersistence(entity: Plan): PlanModel {
    return {
      id: entity.id.value,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
      name: entity.props.name,
      description: entity.props.description,
      isActive: entity.props.isActive,
      prices: entity.prices,
      features: entity.features
    };
  }

  toDomain(model: PlanModel): Plan {
    return new Plan({
      id: new PlanId(model.id),
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate(),
      props: {
        name: model.name,
        description: model.description,
        isActive: model.isActive,
        prices: model.prices,
        features: model.features
      },
    });
  }

  toResponse(entity: Plan): PlanResponse {
    const response = new PlanResponse(entity);
    const props = entity.props;
    response.name = props.name;
    response.description = props.description;
    response.isActive = props.isActive;
    response.prices = props.prices;
    response.features = props.features;
    return response;
  }

}
