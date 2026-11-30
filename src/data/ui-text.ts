export type LocalizedText = { en: string; sw: string };

export const uiText = {
  skipContent: { en: 'Skip to content', sw: 'Ruka hadi maudhui' },
  primaryNav: { en: 'Primary navigation', sw: 'Uelekezaji mkuu' },
  home: { en: 'PesaJamaa home', sw: 'Ukurasa wa nyumbani wa PesaJamaa' },
  breadcrumb: { en: 'Breadcrumb', sw: 'Viungo vya ukurasa' },
  language: { en: 'Language', sw: 'Lugha' },
  english: { en: 'English', sw: 'English' },
  kiswahili: { en: 'Kiswahili', sw: 'Kiswahili' },
  flagAlt: { en: 'Tanzania national flag', sw: 'Bendera ya Taifa ya Tanzania' },
  logoAlt: { en: 'PesaJamaa', sw: 'PesaJamaa' },
  requestDemo: { en: 'Request a demo', sw: 'Omba onyesho' },
  createAccount: { en: 'Create account', sw: 'Fungua akaunti' },
  openMenu: { en: 'Open menu', sw: 'Fungua menyu' },
  closeMenu: { en: 'Close menu', sw: 'Funga menyu' },
  quickQuestion: { en: 'Quick question', sw: 'Swali la haraka' },
  closeQuestionPrompt: { en: 'Close question prompt', sw: 'Funga dirisha la swali' },
  instagram: { en: 'PesaJamaa on Instagram', sw: 'PesaJamaa kwenye Instagram' },
  youtube: { en: 'PesaJamaa on YouTube', sw: 'PesaJamaa kwenye YouTube' },
  trustedMarquee: {
    en: 'Trusted by groups around Tanzania logos; animation pauses on focus or hover',
    sw: 'Nembo za vikundi vinavyoaminiwa kote Tanzania; uhuishaji husimama unapoweka kisidia au kipanya',
  },
  modulesMarquee: {
    en: 'Community finance modules; animation pauses on focus or hover',
    sw: 'Moduli za fedha za jamii; uhuishaji husimama unapoweka kisidia au kipanya',
  },
  appScreen: (number: number): LocalizedText => ({
    en: `PesaJamaa Android app screen ${number}`,
    sw: `Skrini ya programu ya PesaJamaa Android ${number}`,
  }),
  phone: {
    en: 'PesaJamaa Android app shown on a phone',
    sw: 'Programu ya PesaJamaa Android inayonyeshwa kwenye simu',
  },
  platformStatsEyebrow: { en: 'Platform at a glance', sw: 'Mfumo kwa muhtasari' },
  platformStatsTitle: { en: 'PesaJamaa by the numbers', sw: 'PesaJamaa kwa takwimu' },
  platformStatsSubtitle: {
    en: 'Verified totals will appear here when the secure reporting feed is connected.',
    sw: 'Jumla iliyothibitishwa itaonekana hapa muunganisho salama wa ripoti utakapounganishwa.',
  },
  totalUsers: { en: 'Total Users', sw: 'Jumla ya Watumiaji' },
  totalUsersDescription: {
    en: 'People registered and participating in groups using PesaJamaa.',
    sw: 'Watu waliosajiliwa na kushiriki katika vikundi vinavyotumia PesaJamaa.',
  },
  totalCollected: { en: 'Total Amount Collected', sw: 'Jumla ya Michango Iliyokusanywa' },
  totalCollectedDescription: {
    en: 'Confirmed contributions recorded through the PesaJamaa platform.',
    sw: 'Michango iliyothibitishwa na kurekodiwa kupitia mfumo wa PesaJamaa.',
  },
  trustedGroups: { en: 'Trusted Groups', sw: 'Jumla ya Vikundi Vinavyotumia Mfumo' },
  trustedGroupsDescription: {
    en: 'Groups and organisations registered on PesaJamaa.',
    sw: 'Vikundi na mashirika yaliyosajiliwa kwenye PesaJamaa.',
  },
  awaitingStats: { en: 'Awaiting secure data', sw: 'Inasubiri data salama' },
  statsFootnote: {
    en: 'Aggregated figures only. No member or transaction details are shown.',
    sw: 'Takwimu za jumla tu. Hakuna maelezo ya wanachama au shughuli za fedha zinazonyeshwa.',
  },
  toggleMenu: (labelEn: string, labelSw: string): LocalizedText => ({
    en: `Toggle ${labelEn} menu`,
    sw: `Fungua au funga menyu ya ${labelSw}`,
  }),
} as const;
