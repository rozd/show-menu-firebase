import {IsLocalizedString} from "../../../shared/validator/is-localized-string";
import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {UpdatePlanProps} from "../../domain/entity/plan.props";

export class UpdatePlanRequest {
  @IsLocalizedString()
  readonly name!: LocalizedString;

  @IsLocalizedString()
  readonly description!: LocalizedString;

  constructor(data: Partial<UpdatePlanRequest>) {
    this.name = data.name!;
    this.description = data.description!;
  }

  toProps(): UpdatePlanProps {
    return {
      name: this.name,
      description: this.description,
    };
  }
}
