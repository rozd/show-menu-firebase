import {CreateAccountProps} from "../entity/account.props";
import {
  EventDispatcher
} from "../../../../../lib/ddd/events/event-dispatcher.contract";
import {Account, AccountId} from "../entity/account.entity";
import {CreateAccountContract} from "../repository/account.contracts";
import {DomainEventType} from "../../../../core/events/event-type";

export class CreateAccountOnUserSignupUseCase {
  constructor(
    private service: CreateAccountContract,
    private dispatcher: EventDispatcher<DomainEventType>
  ) {}

  async execute(props: CreateAccountProps): Promise<void> {
    const account = Account.create(AccountId.create(), {
      userIds: [props.creator]
    });
    await this.service.create(account);
    await account.dispatchEvents(this.dispatcher);
  }
}
