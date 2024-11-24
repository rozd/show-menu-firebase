import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {
  InsertObjectPermissionContract
} from "../repository/permission.contracts";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";
import {Permission} from "../vo/permission.vo";
import {RoleType} from "../entity/role.entity";
import {
  FetchAccountContract
} from "../../../accounts/domain/repository/account.contracts";
import {NotFoundException} from "../../../../../lib/exceptions";

export class SetInitialAccountPermissionsUseCase {

  constructor(
    private readonly accounts: FetchAccountContract,
    private readonly accountPermissions: InsertObjectPermissionContract<AccountId>,
    // @ts-ignore: Unused readonly field
    private readonly events: DomainEventRegistry<any>,
  ) {
  }

  async execute(accountId: AccountId): Promise<void> {
    const account = await this.accounts.fetch(accountId);
    if (!account) {
      throw new NotFoundException("Account not found");
    }
    const creatorId = account.creator;
    const permission = new Permission({
      role: RoleType.owner,
      permissions: []
    });
    await this.accountPermissions.insert(creatorId, permission, accountId,);
  }

}
