export const ROLES = {
  SUPER_ADMIN: 'SuperAdmin',
  ORG_ADMIN: 'OrgAdmin',
  MANAGER: 'Manager',
  OPERATOR: 'Operator',
  CUSTOMER: 'Customer',
} as const;

export type UserRole = typeof ROLES[keyof typeof ROLES];

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  tenantId: string;
  isActive: boolean;
}

export interface Permission {
  resource: string;
  action: 'read' | 'create' | 'update' | 'delete';
}

export function canAccess(user: AuthUser, permission: Permission): boolean {
  if (!user.isActive) {
    return false;
  }

  const accessibleRoles: Record<string, string[]> = {
    asset: [ROLES.SUPER_ADMIN, ROLES.ORG_ADMIN, ROLES.MANAGER, ROLES.OPERATOR],
    rental: [ROLES.SUPER_ADMIN, ROLES.ORG_ADMIN, ROLES.MANAGER, ROLES.OPERATOR],
    insight: [ROLES.SUPER_ADMIN, ROLES.ORG_ADMIN, ROLES.MANAGER],
  };

  return accessibleRoles[permission.resource]?.includes(user.role) ?? false;
}

export { default as jwt } from './jwt.js';
