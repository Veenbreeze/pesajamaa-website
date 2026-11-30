export type PlatformStatistic = {
  id: 'total-users' | 'total-collected' | 'trusted-groups';
  displayValue: string;
  available: boolean;
};

export const platformStats = {
  status: 'awaiting-data' as const,
  asOf: null as string | null,
  source: null as string | null,
  items: [
    { id: 'total-users', displayValue: '1000+', available: false },
    { id: 'total-collected', displayValue: 'TZS 30.1M+', available: false },
    { id: 'trusted-groups', displayValue: '30+', available: false },
  ] satisfies PlatformStatistic[],
};
