import {Timestamp} from "firebase-admin/firestore";
import {
  FeatureMapper
} from "../../../../../../../src/app/modules/plans/application/mapper/feature.mapper";
import {
  Feature,
  FeatureId
} from "../../../../../../../src/app/modules/plans/domain/entity/feature.entity";
import {
  FeatureModel
} from "../../../../../../../src/app/modules/plans/infrastructure/model/feature.model";

describe("FeatureMapper", () => {
  const featureMapper = new FeatureMapper();

  it("should map Feature entity to FeatureModel", () => {
    const feature = new Feature({
      id: new FeatureId("feature-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        category: "ai",
        name: {en: "Feature Name"},
        description: {en: "Feature Description"},
      },
    });

    const featureModel = featureMapper.toPersistence(feature);

    expect(featureModel).toEqual({
      id: "feature-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      category: "ai",
      name: {en: "Feature Name"},
      description: {en: "Feature Description"},
    });
  });

  it("should map FeatureModel to Feature entity", () => {
    const featureModel: FeatureModel = {
      id: "feature-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      category: "technicalSupport",
      name: {en: "Feature Name"},
      description: {en: "Feature Description"},
    };

    const feature = featureMapper.toDomain(featureModel);

    expect(feature.id.value).toBe("feature-id");
    expect(feature.createdAt).toEqual(new Date("2023-01-01T00:00:00.000Z"));
    expect(feature.updatedAt).toEqual(new Date("2023-01-02T00:00:00.000Z"));
    expect(feature.props.category).toBe("technicalSupport");
    expect(feature.props.name?.en).toBe("Feature Name");
    expect(feature.props.description?.en).toBe("Feature Description");
  });

  it("should map Feature entity to FeatureResponse", () => {
    const feature = new Feature({
      id: new FeatureId("feature-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        category: "ai",
        name: {en: "Feature Name"},
        description: {en: "Feature Description"},
      },
    });

    const featureResponse = featureMapper.toResponse(feature);

    expect(featureResponse.name?.en).toBe("Feature Name");
    expect(featureResponse.category).toBe("ai");
    expect(featureResponse.description?.en).toBe("Feature Description");
  });

  it("should handle null description when mapping Feature entity to FeatureResponse", () => {
    const feature = new Feature({
      id: new FeatureId("feature-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        category: "ai",
        name: {en: "Feature Name"},
        description: null,
      },
    });

    const featureResponse = featureMapper.toResponse(feature);

    expect(featureResponse.name?.en).toBe("Feature Name");
    expect(featureResponse.category).toBe("ai");
    expect(featureResponse.description).toBeUndefined();
  });
});
