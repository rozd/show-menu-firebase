export enum PermissionType {
  read = "read",
  write = "write",
  addMenu = "addMenu",
  addMenuItem = "addMenuItem",
  addMenuCategory = "addMenuCategory",
}

export type PermissionTypeUnion = keyof typeof PermissionType;
