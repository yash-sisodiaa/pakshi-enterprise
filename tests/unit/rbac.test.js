import { describe, it, expect } from 'vitest';
import { ROLES, hasRole, hasPermission } from '@/lib/rbac';

describe('RBAC Authorization', () => {
  it('enforces role hierarchy correctly', () => {
    const owner = { role: ROLES.OWNER };
    const admin = { role: ROLES.ADMIN };
    const staff = { role: ROLES.STAFF };
    const customer = { role: ROLES.CUSTOMER };

    expect(hasRole(owner, ROLES.ADMIN)).toBe(true);
    expect(hasRole(admin, ROLES.STAFF)).toBe(true);
    expect(hasRole(staff, ROLES.ADMIN)).toBe(false);
    expect(hasRole(customer, ROLES.STAFF)).toBe(false);
    expect(hasRole(null, ROLES.CUSTOMER)).toBe(false);
  });

  it('enforces granular permissions', () => {
    const owner = { role: ROLES.OWNER };
    const staff = { role: ROLES.STAFF };
    const customer = { role: ROLES.CUSTOMER };

    expect(hasPermission(owner, 'users:manage')).toBe(true);
    expect(hasPermission(staff, 'products:write')).toBe(true);
    expect(hasPermission(staff, 'refunds:issue')).toBe(false);
    expect(hasPermission(customer, 'admin:access')).toBe(false);
  });
});
