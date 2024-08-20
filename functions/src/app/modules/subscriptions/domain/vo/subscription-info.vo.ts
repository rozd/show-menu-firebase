import {SubscriptionDuration} from "./subscription-duration.enum";
import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";

export interface SubscriptionInfoProps {
  startDate: Date;
  periodicity: SubscriptionDuration;
}

export class SubscriptionInfo extends ValueObject<SubscriptionInfoProps> {

  get startDate(): Date {
    return this.props.startDate;
  }

  get periodicity(): SubscriptionDuration {
    return this.props.periodicity;
  }

  protected validate(props: SubscriptionInfoProps): void {
    if (!props.startDate) {
      throw new Error("Subscription start date is required");
    }
    if (!props.periodicity) {
      throw new Error("Subscription periodicity is required");
    }
  }

}
