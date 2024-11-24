import {RegisterAdminContract} from "../repository/register-user.contract";
import {RegisterUserProps} from "../entity/user.props";
import {ArgumentInvalidException} from "../../../../../lib/exceptions";

export class RegisterAdminUseCase {
  constructor(
    private readonly admins: RegisterAdminContract,
  ) {
  }

  async execute(params: RegisterUserProps): Promise<void> {
    if (!params.email) {
      throw new ArgumentInvalidException("Email is required");
    }

    await this.admins.registerAdmin(params.userId, params.email);
  }
}
