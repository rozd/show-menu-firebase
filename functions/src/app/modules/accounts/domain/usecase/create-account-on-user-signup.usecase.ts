import {CreateAccountProps} from "../entity/account.props";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {Account, AccountId} from "../entity/account.entity";
import {CreateAccountContract} from "../repository/account.contracts";
import {DomainEventType} from "../../../../core/events/domain-event-type";

export class CreateAccountOnUserSignupUseCase {
  constructor(
    private service: CreateAccountContract,
    private dispatcher: DomainEventDispatcher<DomainEventType>
  ) {}

  async execute(props: CreateAccountProps): Promise<void> {
    const account = Account.create(AccountId.create(), {
      userIds: [props.creator]
    });
    await this.service.create(account);
    await account.dispatchEvents(this.dispatcher);
  }
}
