import { describe, it, expect } from 'vitest';
import {
  isCampaignActiveAt,
  resolveActiveCampaign,
  calculateCampaignDiscount,
} from '@server/services/campaigns';
import {
  calculateReviewSummary,
  isEligibleForReturn,
  csvProductRowSchema,
} from '@server/services/operations';

describe('Phase 7A: Campaigns & Business Operations', () => {
  it('activates campaigns strictly within start/end boundaries and resolves priority', () => {
    const now = new Date('2026-10-22T12:00:00Z');
    const diwali = {
      id: 'c1',
      name: 'Diwali',
      status: 'SCHEDULED',
      priority: 20,
      startsAt: '2026-10-20T00:00:00Z',
      endsAt: '2026-10-25T23:59:59Z',
    };
    const autumn = {
      id: 'c2',
      name: 'Autumn',
      status: 'ACTIVE',
      priority: 10,
      startsAt: '2026-10-01T00:00:00Z',
      endsAt: '2026-10-31T23:59:59Z',
    };
    const paused = { ...diwali, id: 'c3', status: 'PAUSED', priority: 99 };

    expect(isCampaignActiveAt(paused, now)).toBe(false);
    const { activeCampaign, conflictingCampaigns } = resolveActiveCampaign([autumn, diwali, paused], now);
    expect(activeCampaign.id).toBe('c1');
    expect(conflictingCampaigns).toHaveLength(1);
    expect(conflictingCampaigns[0].id).toBe('c2');
  });

  it('calculates campaign discount with maxDiscount cap', () => {
    const rule = { discountType: 'PERCENTAGE', discountValue: 20, minCartValue: 1000, maxDiscount: 400 };
    expect(calculateCampaignDiscount(rule, 800)).toBe(0);
    expect(calculateCampaignDiscount(rule, 3000)).toBe(400);
  });

  it('computes review summaries and checks 7-day return eligibility', () => {
    const summary = calculateReviewSummary([
      { rating: 5, isApproved: true },
      { rating: 4, isApproved: true },
      { rating: 1, isApproved: false },
    ]);
    expect(summary).toEqual({ averageRating: 4.5, totalReviews: 2 });

    const now = new Date('2026-12-10T00:00:00Z');
    expect(isEligibleForReturn('2026-12-05T00:00:00Z', 7, now)).toBe(true);
    expect(isEligibleForReturn('2026-11-25T00:00:00Z', 7, now)).toBe(false);
  });

  it('validates CSV bulk product import rows', () => {
    const row = csvProductRowSchema.parse({
      name: 'Meenakari Studs',
      slug: 'meenakari-studs',
      sku: 'PK-EAR-055',
      categorySlug: 'earrings',
      sellingPrice: '799',
      originalPrice: '1099',
      stock: '15',
    });
    expect(row.sellingPrice).toBe(799);
    expect(row.stock).toBe(15);
  });
});
