import { roundINR } from './pricing.js';

export function isCampaignActiveAt(campaign, now = new Date()) {
  if (!campaign) return false;
  if (campaign.status === 'PAUSED' || campaign.status === 'ARCHIVED' || campaign.status === 'DRAFT') {
    return false;
  }
  const start = new Date(campaign.startsAt);
  const end = new Date(campaign.endsAt);
  return start <= now && now <= end;
}

export function resolveActiveCampaign(campaigns = [], now = new Date()) {
  const active = campaigns
    .filter((c) => isCampaignActiveAt(c, now))
    .sort((a, b) => (b.priority || 0) - (a.priority || 0));

  return {
    activeCampaign: active[0] || null,
    conflictingCampaigns: active.slice(1),
  };
}

export function calculateCampaignDiscount(rule, subtotal) {
  if (!rule || subtotal < Number(rule.minCartValue || 0)) {
    return 0;
  }
  let discount = 0;
  if (rule.discountType === 'PERCENTAGE') {
    discount = (subtotal * Number(rule.discountValue)) / 100;
    if (rule.maxDiscount) {
      discount = Math.min(discount, Number(rule.maxDiscount));
    }
  } else {
    discount = Number(rule.discountValue);
  }
  return Math.min(roundINR(discount), subtotal);
}
