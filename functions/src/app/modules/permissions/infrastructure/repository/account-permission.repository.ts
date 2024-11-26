import {PermissionRepository} from "./permission.repository";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export type AccountPermissionRepository = PermissionRepository<AccountId>;
