export type PlatformStatistic = {
  id: 'total-users' | 'total-collected' | 'trusted-groups';
  displayValue: string;
  available: boolean;
};

export const platformStats = {
  status: 'available' as const,
  asOf: null as string | null,
  source: 'PesaJamaa-provided platform totals' as string | null,
  items: [
    { id: 'total-users', displayValue: '1000+', available: true },
    { id: 'total-collected', displayValue: 'TZS 140.1M+', available: true },
    { id: 'trusted-groups', displayValue: '30+', available: true },
  ] satisfies PlatformStatistic[],
};
