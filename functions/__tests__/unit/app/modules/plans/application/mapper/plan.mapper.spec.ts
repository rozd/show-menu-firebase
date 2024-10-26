import {Timestamp} from "firebase-admin/firestore";
import {
  PlanMapper
} from "../../../../../../../src/app/modules/plans/application/mapper/plan.mapper";
import {
  Plan,
  PlanId
} from "../../../../../../../src/app/modules/plans/domain/entity/plan.entity";
import {
  PlanPrice
} from "../../../../../../../src/app/modules/plans/domain/vo/plan-price.vo";
import {
  PlanFeature
} from "../../../../../../../src/app/modules/plans/domain/vo/plan-feature.vo";
import {
  PlanModel
} from "../../../../../../../src/app/modules/plans/infrastructure/model/plan.model";

describe("PlanMapper", () => {
  const planMapper = new PlanMapper();

  it("should map Plan entity to PlanModel", () => {
    const plan = new Plan({
      id: new PlanId("plan-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        SKU: "sku-123",
        name: {en: "Plan Name"},
        description: {en: "Plan Description"},
        isActive: true,
        prices: [new PlanPrice({ price: { amount: 100, currency: { name: "USD", base: null, digits: null, symbol: null } }, duration: "monthly" })],
        features: [new PlanFeature({ featureId: "feat-1", quota: { unit: "count", limit: 0 } })],
      },
    });

    const planModel = planMapper.toPersistence(plan);

    expect(planModel).toEqual({
      id: "plan-id",
      SKU: "sku-123",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      name: {en: "Plan Name"},
      description: {en: "Plan Description"},
      isActive: true,
      prices: [{ price: { amount: 100, currency: {name : "USD", symbol: null, digits: null, base: null} }, duration: "monthly" }],
      features: [{ featureId: "feat-1", quota: { unit: "count", limit: 0 } }],
    });
  });

  it("should map PlanModel to Plan entity", () => {
    const planModel: PlanModel = {
      id: "plan-id",
      SKU: "sku-123",
      name: {en: "Plan Name"},
      description: {en: "Plan Description"},
      isActive: true,
      prices: [{ price: { amount: 100, currency: {name: "USD", base: null, digits: null, symbol: null} }, duration: "monthly" }],
      features: [{ featureId: "feat-1", quota: { unit: "count", limit: 0 } }],
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
    }

    const plan = planMapper.toDomain(planModel);

    expect(plan.id.value).toBe("plan-id");
    expect(plan.createdAt).toEqual(new Date("2023-01-01T00:00:00.000Z"));
    expect(plan.updatedAt).toEqual(new Date("2023-01-02T00:00:00.000Z"));
    expect(plan.props.SKU).toBe("sku-123");
    expect(plan.props.name.en).toBe("Plan Name");
    expect(plan.props.description.en).toBe("Plan Description");
    expect(plan.props.isActive).toBe(true);
    expect(plan.props.prices[0].toObject()).toEqual({ price: { amount: 100, currency: {name: "USD", base: null, symbol: null, digits: null} }, duration: "monthly" });
    expect(plan.props.features[0].toObject()).toEqual({ featureId: "feat-1", quota: { unit: "count", limit: 0 } });
  });

  it("should map Plan entity to PlanResponse", () => {
    const plan = new Plan({
      id: new PlanId("plan-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        SKU: "sku-123",
        name: {en: "Plan Name"},
        description: {en: "Plan Description"},
        isActive: true,
        prices: [new PlanPrice({ price: { amount: 100, currency: { name: "USD", base: null, digits: null, symbol: null } }, duration: "monthly" })],
        features: [new PlanFeature({ featureId: "feat-1", quota: { unit: "count", limit: 0 } })],
      },
    });

    const planResponse = planMapper.toResponse(plan);

    expect(planResponse.SKU).toBe("sku-123");
    expect(planResponse.name).toStrictEqual({en: "Plan Name"});
    expect(planResponse.description?.en).toBe("Plan Description");
    expect(planResponse.isActive).toBe(true);
    expect(planResponse.prices).toEqual([{ price: { amount: 100, currency: { name: "USD", base: null, digits: null, symbol: null } }, duration: "monthly" }]);
    expect(planResponse.features).toEqual([{ featureId: "feat-1", quota: { unit: "count", limit: 0 } }]);
  });
});
