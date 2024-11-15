import {RegisterAdminContract} from "../repository/register-user.contract";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";
import {RegisterUserProps} from "../entity/user.props";
import {ArgumentInvalidException} from "../../../../../lib/exceptions";

export class RegisterAdminUseCase {
  constructor(
    private readonly admins: RegisterAdminContract,
    private readonly _: DomainEventRegistry<any>
  ) {
  }

  async execute(params: RegisterUserProps): Promise<void> {
    if (!params.email) {
      throw new ArgumentInvalidException("Email is required");
    }

    await this.admins.registerAdmin(params.userId, params.email);
  }
}
