export const ROLES = {
  OWNER: 'OWNER',
  ADMIN: 'ADMIN',
  STAFF: 'STAFF',
  CUSTOMER: 'CUSTOMER',
};

const ROLE_HIERARCHY = {
  OWNER: 4,
  ADMIN: 3,
  STAFF: 2,
  CUSTOMER: 1,
};

const PERMISSIONS = {
  'admin:access': [ROLES.OWNER, ROLES.ADMIN, ROLES.STAFF],
  'products:write': [ROLES.OWNER, ROLES.ADMIN, ROLES.STAFF],
  'orders:write': [ROLES.OWNER, ROLES.ADMIN, ROLES.STAFF],
  'campaigns:write': [ROLES.OWNER, ROLES.ADMIN],
  'refunds:issue': [ROLES.OWNER, ROLES.ADMIN],
  'settings:write': [ROLES.OWNER, ROLES.ADMIN],
  'users:manage': [ROLES.OWNER],
};

export function hasRole(user, requiredRole) {
  if (!user || !user.role) return false;
  return (ROLE_HIERARCHY[user.role] || 0) >= (ROLE_HIERARCHY[requiredRole] || 99);
}

export function hasPermission(user, permission) {
  if (!user || !user.role) return false;
  const allowed = PERMISSIONS[permission];
  if (!allowed) return false;
  return allowed.includes(user.role);
}
