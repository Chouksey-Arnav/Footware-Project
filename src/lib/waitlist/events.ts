import type { Role } from "./schema";

/** Fired by any "join as ..." link so the form can preselect a role. */
export const SELECT_ROLE_EVENT = "waysole:select-role";

export type SelectRoleDetail = { role: Role };
