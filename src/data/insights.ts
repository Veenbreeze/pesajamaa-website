export interface Insight {
  category: string;
  categorySw: string;
  date: string;
  dateSw: string;
  read: string;
  readSw: string;
  title: string;
  titleSw: string;
  excerpt: string;
  excerptSw: string;
  slug: string;
  href: '/insights';
}

export const insights: Insight[] = [
  {
    category: 'Pledges',
    categorySw: 'Ahadi',
    date: 'Nov 2026',
    dateSw: 'Novemba 2026',
    read: 'Note',
    readSw: 'Dokezo',
    title: 'A clearer way to follow pledges',
    titleSw: 'Njia wazi zaidi ya kufuatilia ahadi',
    excerpt:
      'How pledge records, donors and donations fit together in the portal.',
    excerptSw:
      'Jinsi kumbukumbu za ahadi, wafadhili na michango zinavyoungana kwenye portal.',
    slug: 'pledge-records',
    href: '/insights',
  },
  {
    category: 'SMS',
    categorySw: 'SMS',
    date: 'Oct 2026',
    dateSw: 'Oktoba 2026',
    read: 'Note',
    readSw: 'Dokezo',
    title: 'SMS that supports follow-up',
    titleSw: 'SMS inayosaidia ufuatiliaji',
    excerpt:
      'A short look at Scheduled SMS, Sender IDs and SMS Logs in the portal.',
    excerptSw:
      'Mtazamo mfupi kuhusu SMS zilizopangwa, Vitambulisho vya mtumaji na Kumbukumbu za SMS kwenye portal.',
    slug: 'sms-follow-up',
    href: '/insights',
  },
  {
    category: 'Reports',
    categorySw: 'Ripoti',
    date: 'Sep 2026',
    dateSw: 'Septemba 2026',
    read: 'Note',
    readSw: 'Dokezo',
    title: 'Read a collection report before your next meeting',
    titleSw: 'Soma ripoti ya ukusanyaji kabla ya mkutano ujao',
    excerpt:
      'What Collection Reports show and how to check them against pledge records.',
    excerptSw:
      'Ripoti za Ukusanyaji zinaonyesha nini na jinsi ya kuzikagua dhidi ya kumbukumbu za ahadi.',
    slug: 'collection-reports',
    href: '/insights',
  },
];
