import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {Plan, PlanId} from "../../domain/entity/plan.entity";
import {PlanResponse} from "../dto/plan.response.dto";
import {PlanModel} from "../../infrastructure/model/plan.model";
import {Timestamp} from "firebase-admin/firestore";
import {PlanPrice} from "../../domain/vo/plan-price.vo";
import {PlanFeature} from "../../domain/vo/plan-feature.vo";

export class PlanMapper implements Mapper<Plan, PlanModel, PlanResponse> {
  toPersistence(entity: Plan): PlanModel {
    return {
      id: entity.id.value,
      SKU: entity.props.SKU,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
      name: entity.props.name,
      description: entity.props.description,
      isActive: entity.props.isActive,
      prices: entity.prices.map(vo => vo.toObject()),
      features: entity.features.map(vo => vo.toObject()),
    };
  }

  toDomain(model: PlanModel): Plan {
    return new Plan({
      id: new PlanId(model.id),
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate(),
      props: {
        SKU: model.SKU,
        name: model.name,
        description: model.description,
        isActive: model.isActive,
        prices: model.prices.map(props => new PlanPrice(props)),
        features: model.features.map(props => new PlanFeature(props)),
      },
    });
  }

  toResponse(entity: Plan): PlanResponse {
    const response = new PlanResponse(entity);
    const props = entity.props;
    response.SKU = props.SKU;
    response.name = props.name;
    response.description = props.description;
    response.isActive = props.isActive;
    response.prices = props.prices.map(vo => vo.toObject());
    response.features = props.features.map(vo => vo.toObject());
    return response;
  }

}
