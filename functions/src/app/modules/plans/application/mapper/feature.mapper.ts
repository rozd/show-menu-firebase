import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {Feature, FeatureId} from "../../domain/entity/feature.entity";
import {FeatureModel} from "../../infrastructure/model/feature.model";
import {Timestamp} from "firebase-admin/firestore";
import {FeatureResponse} from "../dto/feature.response.dto";

export class FeatureMapper implements Mapper<Feature, FeatureModel, FeatureResponse> {

  toPersistence(entity: Feature): FeatureModel {
    return {
      id: entity.id.value,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
      category: entity.category,
      name: entity.name,
      description: entity.description
    };
  }

  toDomain(record: FeatureModel): Feature {
    return new Feature({
      id: new FeatureId(record.id),
      createdAt: record.createdAt.toDate(),
      updatedAt: record.updatedAt.toDate(),
      props: {
        category: record.category,
        name: record.name,
        description: record.description,
      }
    })
  }

  toResponse(entity: Feature): FeatureResponse {
    const response = new FeatureResponse(entity);
    const props = entity.props;
    response.name = props.name;
    response.category = props.category;
    response.description = props.description || undefined;
    return response;
  }

}
