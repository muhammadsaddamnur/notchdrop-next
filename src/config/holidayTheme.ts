export interface HolidayPackageOverride {
  devices: number;
  price: number;
}

export const holidayTheme = {
  /** Toggle the Christmas & New Year theme on or off across the entire site. */
  enabled: true,
  /** Holiday discount percentage applied on top of standard bundle prices when enabled. */
  discountPercent: 50,
  badgeText: 'Christmas & New Year · Extra 50% OFF',
  yearTransition: {
    from: '2026',
    to: '2027',
  },
  bannerTitle: 'Christmas & New Year Sale',
  bannerSubtitle: 'Bundle savings + extra 50% OFF for the holidays. Up to 67% total savings.',
  bannerCta: 'Claim Extra 50% OFF',
  /** Optional coupon code shown in the banner and pricing section (leave empty string to hide). */
  promoCode: '',
  /**
   * Optional explicit holiday price overrides per device tier.
   * When null, `discountPercent` is applied to the standard bundle prices ($15 / $25 / $45).
   */
  packagePriceOverrides: null as HolidayPackageOverride[] | null,
} as const;
