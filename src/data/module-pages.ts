import type { InfoPage } from './types';

export const solutionPages: InfoPage[] = [
  {
    slug: 'churches',
    eyebrow: 'Solutions · Churches',
    eyebrowSw: 'Suluhisho · Makanisa',
    title: 'Pledge records for church teams',
    titleSw: 'Kumbukumbu za ahadi kwa timu za kanisa',
    intro:
      'Record pledges and pledge donations, keep donor details with the right entries, and use SMS to follow up with the people involved.',
    introSw:
      'Rekodi ahadi na michango ya ahadi, weka maelezo ya wafadhili pamoja na kumbukumbu sahihi, na tumia SMS kufuatilia na watu husika.',
    sections: [
      {
        heading: 'Record each pledge clearly',
        headingSw: 'Rekodi kila ahadi kwa uwazi',
        body:
          'Create pledge records for building funds, missions or weekly appeals, then review pledged amounts beside recorded donations.',
        bodySw:
          'Tengeneza kumbukumbu za ahadi kwa mifuko ya ujenzi, uinjilisti au kampeni za kila wiki, kisha kagua kiasi kilichoahidiwa pamoja na michango iliyorekodiwa.',
        bullets: [
          { en: 'Pledges, donations and donor details in related records', sw: 'Ahadi, michango na maelezo ya wafadhili kwenye kumbukumbu zinazohusiana' },
          { en: 'Live Pledging in the web portal', sw: 'Live Pledging kwenye portal ya wavuti' },
          { en: 'Pledge Groups for separate appeals', sw: 'Pledge Groups kwa kampeni tofauti' },
        ],
      },
      {
        heading: 'Keep communication simple',
        headingSw: 'Weka mawasiliano rahisi',
        body:
          'Scheduled SMS and SMS Logs help teams plan follow-up and check what was sent without relying on scattered chat lists.',
        bodySw:
          'SMS zilizopangwa na Kumbukumbu za SMS husaidia timu kupanga ufuatiliaji na kukagua zilizotumwa bila kutegemea orodha za gumzo zilizotawanyika.',
        bullets: [
          { en: 'Scheduled SMS for reminders', sw: 'SMS zilizopangwa kwa vikumbusho' },
          { en: 'Sender IDs for recognisable messages', sw: 'Vitambulisho vya mtumaji kwa ujumbe unaotambulika' },
          { en: 'SMS Logs for later review', sw: 'Kumbukumbu za SMS kwa ukaguzi wa baadaye' },
        ],
      },
      {
        heading: 'Review before the meeting',
        headingSw: 'Kagua kabla ya mkutano',
        body:
          'Collection Reports bring recorded pledge and donation information into a view the team can check together.',
        bodySw:
          'Ripoti za Ukusanyaji zinaingiza taarifa za ahadi na michango zilizorekodiwa kwenye mtazamo ambao timu inaweza kukagua pamoja.',
        bullets: [
          { en: 'Collection Reports in the portal', sw: 'Ripoti za Ukusanyaji kwenye portal' },
          { en: 'Donor records linked to donations', sw: 'Kumbukumbu za wafadhili zilizounganishwa na michango' },
          { en: 'A shared reference for discussions', sw: 'Chanzo cha pamoja kwa majadiliano' },
        ],
      },
    ],
    cards: [
      {
        title: 'Building appeals',
        titleSw: 'Kampeni za ujenzi',
        body: 'Track a building-fund pledge group and its recorded donations.',
        bodySw: 'Fuatilia kikundi cha ahadi za ujenzi na michango yake iliyorekodiwa.',
      },
      {
        title: 'Weekly appeals',
        titleSw: 'Kampeni za kila wiki',
        body: 'Keep pledge and donation entries together for each appeal.',
        bodySw: 'Weka kumbukumbu za ahadi na michango pamoja kwa kila kampeni.',
      },
      {
        title: 'Follow-up SMS',
        titleSw: 'SMS za ufuatiliaji',
        body: 'Schedule a reminder, then review it in the SMS log.',
        bodySw: 'Panga kikumbusho, kisha kikague kwenye kumbukumbu ya SMS.',
      },
    ],
  },
  {
    slug: 'vicoba-chamas',
    eyebrow: 'Solutions · VICOBA / Chamas',
    eyebrowSw: 'Suluhisho · VICOBA / Chamas',
    title: 'Pledge tracking and SMS for chamas',
    titleSw: 'Ufuatiliaji wa ahadi na SMS kwa chamas',
    intro:
      'For VICOBA and chama groups, PesaJamaa supports pledge records and SMS communication around collections and group meetings.',
    introSw:
      'Kwa vikundi vya VICOBA na chama, PesaJamaa inasaidia kumbukumbu za ahadi na mawasiliano ya SMS kuhusu ukusanyaji na mikutano ya kikundi.',
    sections: [
      {
        heading: 'Track pledges by group',
        headingSw: 'Fuatilia ahadi kwa kikundi',
        body:
          'Use Pledge Groups to separate collection rounds or appeals, then record donations and donor details against the right pledge.',
        bodySw:
          'Tumia Pledge Groups kutenganisha duru za ukusanyaji au kampeni, kisha rekodi michango na maelezo ya wafadhili kwenye ahadi sahihi.',
        bullets: [
          { en: 'Pledge Groups for each round or appeal', sw: 'Pledge Groups kwa kila duru au kampeni' },
          { en: 'Pledge donations recorded in the portal', sw: 'Michango ya ahadi ikirekodiwa kwenye portal' },
          { en: 'Donor details kept with the record', sw: 'Maelezo ya mfadhili yakihifadhiwa pamoja na kumbukumbu' },
        ],
      },
      {
        heading: 'Coordinate SMS updates',
        headingSw: 'Ratibu taarifa za SMS',
        body:
          'Scheduled SMS and SMS Assignment help teams prepare messages before meetings and review the SMS log afterwards.',
        bodySw:
          'SMS zilizopangwa na SMS Assignment husaidia timu kuandaa ujumbe kabla ya mikutano na kukagua kumbukumbu ya SMS baadaye.',
        bullets: [
          { en: 'Schedule meeting reminders', sw: 'Panga vikumbusho vya mkutano' },
          { en: 'Assign SMS tasks to the right user', sw: 'Panga kazi za SMS kwa mtumiaji sahihi' },
          { en: 'Review SMS Logs after sending', sw: 'Kagua Kumbukumbu za SMS baada ya kutuma' },
        ],
      },
      {
        heading: 'Check the records together',
        headingSw: 'Kagua kumbukumbu pamoja',
        body:
          'Collection Reports give the team a shared view of pledges and recorded donations before a group review.',
        bodySw:
          'Ripoti za Ukusanyaji hupa timu mtazamo wa pamoja wa ahadi na michango iliyorekodiwa kabla ya tathmini ya kikundi.',
        bullets: [
          { en: 'Reports built from recorded entries', sw: 'Ripoti zinazotokana na kumbukumbu zilizorekodiwa' },
          { en: 'Pledge and donation history', sw: 'Historia ya ahadi na michango' },
          { en: 'A shared reference for discussions', sw: 'Chanzo cha pamoja kwa majadiliano' },
        ],
      },
    ],
    cards: [
      {
        title: 'Collection rounds',
        titleSw: 'Duru za ukusanyaji',
        body: 'Separate pledge groups for different rounds or appeals.',
        bodySw: 'Tenganisha vikundi vya ahadi kwa duru au kampeni tofauti.',
      },
      {
        title: 'SMS coordination',
        titleSw: 'Uratanishi wa SMS',
        body: 'Plan messages, assign the task and keep an SMS record.',
        bodySw: 'Panga ujumbe, gawa kazi na weka kumbukumbu ya SMS.',
      },
      {
        title: 'Group reporting',
        titleSw: 'Ripoti za kikundi',
        body: 'Use Collection Reports when the team reviews entries.',
        bodySw: 'Tumia Ripoti za Ukusanyaji timu inapokagua kumbukumbu.',
      },
    ],
  },
  {
    slug: 'ngos',
    eyebrow: 'Solutions · NGOs',
    eyebrowSw: 'Suluhisho · NGOs',
    title: 'Pledge and donor records for NGOs',
    titleSw: 'Kumbukumbu za ahadi na wafadhili kwa NGOs',
    intro:
      'Record donor pledges and donations, keep donor details close to each entry, and review collection reports with your team.',
    introSw:
      'Rekodi ahadi za wafadhili na michango, weka maelezo ya mfadhili karibu na kila kumbukumbu, na kagua ripoti za ukusanyaji pamoja na timu yako.',
    sections: [
      {
        heading: 'Donor pledges in one place',
        headingSw: 'Ahadi za wafadhili sehemu moja',
        body:
          'Pledges, pledge donors and pledge donations are separate verified record areas in the portal and can be reviewed together.',
        bodySw:
          'Ahadi, wafadhili wa ahadi na michango ya ahadi ni maeneo tofauti ya kumbukumbu kwenye portal, na yanaweza kukaguliwa pamoja.',
        bullets: [
          { en: 'Pledge records for commitments', sw: 'Kumbukumbu za ahadi kwa ajili ya ahadi zilizotolewa' },
          { en: 'Donor records for context', sw: 'Kumbukumbu za wafadhili kwa muktadha' },
          { en: 'Donation entries for what was recorded', sw: 'Kumbukumbu za michango kwa yaliyorekodiwa' },
        ],
      },
      {
        heading: 'Reporting from the portal',
        headingSw: 'Kuripoti kutoka kwenye portal',
        body:
          'Collection Reports provide a place to review the recorded information before a team update or board discussion.',
        bodySw:
          'Ripoti za Ukusanyaji hutoa mahali pa kukagua taarifa zilizorekodiwa kabla ya taarifa ya timu au majadiliano ya bodi.',
        bullets: [
          { en: 'Collection Reports area', sw: 'Eneo la Ripoti za Ukusanyaji' },
          { en: 'Pledge Group context', sw: 'Muktadha wa Pledge Groups' },
          { en: 'Review before sharing figures', sw: 'Kagua kabla ya kushiriki namba' },
        ],
      },
      {
        heading: 'Support communication',
        headingSw: 'Mawasiliano ya usaidizi',
        body:
          'Use Scheduled SMS and SMS Logs to keep supporters informed and to check which messages were sent.',
        bodySw:
          'Tumia SMS zilizopangwa na Kumbukumbu za SMS kuwafahamisha wafadhili na kukagua ujumbe uliotumwa.',
        bullets: [
          { en: 'Scheduled SMS for updates', sw: 'SMS zilizopangwa kwa taarifa' },
          { en: 'Sender IDs for clarity', sw: 'Vitambulisho vya mtumaji kwa uwazi' },
          { en: 'SMS Logs for review', sw: 'Kumbukumbu za SMS kwa ukaguzi' },
        ],
      },
    ],
    cards: [
      {
        title: 'Donor records',
        titleSw: 'Kumbukumbu za wafadhili',
        body: 'Keep donor context beside pledge entries.',
        bodySw: 'Weka maelezo ya mfadhili karibu na kumbukumbu za ahadi.',
      },
      {
        title: 'Pledge Groups',
        titleSw: 'Vikundi vya ahadi',
        body: 'Separate commitments by appeal or programme area.',
        bodySw: 'Tenganisha ahadi kwa kampeni au eneo la programu.',
      },
      {
        title: 'SMS updates',
        titleSw: 'Taarifa za SMS',
        body: 'Plan and review supporter messages in the portal.',
        bodySw: 'Panga na ukague ujumbe kwa wafadhili kwenye portal.',
      },
    ],
  },
  {
    slug: 'event-organizers',
    eyebrow: 'Solutions · Event Organizers',
    eyebrowSw: 'Suluhisho · Waandaji wa Matukio',
    title: 'Pledge collection and SMS for events',
    titleSw: 'Ukusanyaji wa ahadi na SMS kwa matukio',
    intro:
      'Use PesaJamaa as a use case for event appeals: record pledges and donations, group them under a pledge group, and send SMS updates around the event.',
    introSw:
      'Tumia PesaJamaa kama mfano wa matumizi kwa kampeni za matukio: rekodi ahadi na michango, viweke kwenye kikundi cha ahadi, na tuma taarifa za SMS kuhusu tukio.',
    sections: [
      {
        heading: 'Set up an event appeal',
        headingSw: 'Weka kampeni ya tukio',
        body:
          'Keep pledge entries for an appeal together in a Pledge Group and record donations and donors in the related portal areas.',
        bodySw:
          'Weka kumbukumbu za ahadi za kampeni pamoja kwenye Pledge Group na urekodi michango na wafadhili kwenye maeneo yanayohusiana ya portal.',
        bullets: [
          { en: 'A pledge group for the appeal', sw: 'Kikundi cha ahadi kwa kampeni' },
          { en: 'Donation entries linked to the appeal', sw: 'Kumbukumbu za michango zilizounganishwa na kampeni' },
          { en: 'Donor details kept for context', sw: 'Maelezo ya wafadhili yakiwekwa kwa muktadha' },
        ],
      },
      {
        heading: 'Communicate by SMS',
        headingSw: 'Wasiliana kwa SMS',
        body:
          'Use Scheduled SMS and Sender IDs for event communication, then check SMS Logs when you need to confirm what was sent.',
        bodySw:
          'Tumia SMS zilizopangwa na Vitambulisho vya mtumaji kwa mawasiliano ya tukio, kisha angalia Kumbukumbu za SMS unapohitaji kuthibitisha zilizotumwa.',
        bullets: [
          { en: 'Scheduled pre-event messages', sw: 'Ujumbe uliopangwa kabla ya tukio' },
          { en: 'Recognisable Sender IDs', sw: 'Vitambulisho vya mtumaji vinavyotambulika' },
          { en: 'SMS Logs for confirmation', sw: 'Kumbukumbu za SMS kwa uthibitisho' },
        ],
      },
      {
        heading: 'Review after the event',
        headingSw: 'Kagua baada ya tukio',
        body:
          'Collection Reports give organisers a clear place to review the recorded pledge and donation information after the appeal.',
        bodySw:
          'Ripoti za Ukusanyaji huwapa waandaji mahali wazi pa kukagua ahadi na michango iliyorekodiwa baada ya kampeni.',
        bullets: [
          { en: 'Recorded pledge information', sw: 'Taarifa za ahadi zilizorekodiwa' },
          { en: 'Recorded donation information', sw: 'Taarifa za michango zilizorekodiwa' },
          { en: 'Portal-based review', sw: 'Ukaguzi kwenye portal' },
        ],
      },
    ],
    cards: [
      {
        title: 'Event appeals',
        titleSw: 'Kampeni za matukio',
        body: 'Group pledge records under one appeal.',
        bodySw: 'Weka kumbukumbu za ahadi pamoja kwenye kampeni moja.',
      },
      {
        title: 'Event SMS',
        titleSw: 'SMS za tukio',
        body: 'Schedule messages and review the SMS log.',
        bodySw: 'Panga ujumbe na ukague kumbukumbu ya SMS.',
      },
      {
        title: 'Post-event review',
        titleSw: 'Ukaguzi baada ya tukio',
        body: 'Use Collection Reports to check recorded entries.',
        bodySw: 'Tumia Ripoti za Ukusanyaji kukagua kumbukumbu zilizorekodiwa.',
      },
    ],
  },
  {
    slug: 'schools',
    eyebrow: 'Solutions · Schools',
    eyebrowSw: 'Suluhisho · Shule',
    title: 'Pledge records for school projects',
    titleSw: 'Kumbukumbu za ahadi kwa miradi ya shule',
    intro:
      'Schools can record project pledges and donations, keep donor details with each entry, and use SMS for communication with the school community.',
    introSw:
      'Shule zinaweza kurekodi ahadi na michango ya miradi, kuweka maelezo ya wafadhili pamoja na kila kumbukumbu, na kutumia SMS kwa mawasiliano na jamii ya shule.',
    sections: [
      {
        heading: 'Project pledges',
        headingSw: 'Ahadi za miradi',
        body:
          'Create a pledge group for a library, classroom or building appeal and record donations in the related portal areas.',
        bodySw:
          'Tengeneza kikundi cha ahadi kwa maktaba, darasa au kampeni ya ujenzi na urekodi michango kwenye maeneo yanayohusiana ya portal.',
        bullets: [
          { en: 'Pledge Groups for a project appeal', sw: 'Pledge Groups kwa kampeni ya mradi' },
          { en: 'Donor details with the record', sw: 'Maelezo ya mfadhili pamoja na kumbukumbu' },
          { en: 'Donation entries in the portal', sw: 'Kumbukumbu za michango kwenye portal' },
        ],
      },
      {
        heading: 'Communication for families',
        headingSw: 'Mawasiliano kwa familia',
        body:
          'Scheduled SMS and SMS Logs give schools a way to plan updates and check what was sent to the community.',
        bodySw:
          'SMS zilizopangwa na Kumbukumbu za SMS huwapa shule njia ya kupanga taarifa na kukagua zilizotumwa kwa jamii.',
        bullets: [
          { en: 'Scheduled SMS notices', sw: 'Taarifa za SMS zilizopangwa' },
          { en: 'Sender IDs for recognisable messages', sw: 'Vitambulisho vya mtumaji kwa ujumbe unaotambulika' },
          { en: 'SMS Logs for review', sw: 'Kumbukumbu za SMS kwa ukaguzi' },
        ],
      },
      {
        heading: 'Review with the committee',
        headingSw: 'Kagua pamoja na kamati',
        body:
          'Collection Reports provide a shared view of recorded pledges and donations before a committee discussion.',
        bodySw:
          'Ripoti za Ukusanyaji hutoa mtazamo wa pamoja wa ahadi na michango iliyorekodiwa kabla ya majadiliano ya kamati.',
        bullets: [
          { en: 'Collection Reports area', sw: 'Eneo la Ripoti za Ukusanyaji' },
          { en: 'Pledge and donation context', sw: 'Muktadha wa ahadi na michango' },
          { en: 'Portal-based review', sw: 'Ukaguzi kwenye portal' },
        ],
      },
    ],
    cards: [
      {
        title: 'Project appeals',
        titleSw: 'Kampeni za miradi',
        body: 'Keep project pledge records in one pledge group.',
        bodySw: 'Weka kumbukumbu za ahadi za mradi kwenye kikundi kimoja.',
      },
      {
        title: 'School notices',
        titleSw: 'Taarifa za shule',
        body: 'Plan SMS communication and keep the log for review.',
        bodySw: 'Panga mawasiliano ya SMS na weka kumbukumbu kwa ukaguzi.',
      },
      {
        title: 'Committee review',
        titleSw: 'Ukaguzi wa kamati',
        body: 'Use Collection Reports to check recorded entries.',
        bodySw: 'Tumia Ripoti za Ukusanyaji kukagua kumbukumbu zilizorekodiwa.',
      },
    ],
  },
];

export const featurePages: InfoPage[] = [
  {
    slug: 'pledges',
    eyebrow: 'Features · Pledges',
    eyebrowSw: 'Vipengele · Ahadi',
    title: 'Pledges',
    titleSw: 'Ahadi',
    intro:
      'Record pledges, donors and donations in the portal and keep them connected to the right pledge group.',
    introSw:
      'Rekodi ahadi, wafadhili na michango kwenye portal na uviunganishe na kikundi sahihi cha ahadi.',
    sections: [
      {
        heading: 'Create a pledge record',
        headingSw: 'Tengeneza kumbukumbu ya ahadi',
        body:
          'The portal includes Pledges, pledge donations and pledge donors as verified areas for recording pledge information.',
        bodySw:
          'Portal inajumuisha Pledges, michango ya ahadi na wafadhili wa ahadi kama maeneo yaliyothibitishwa ya kurekodi taarifa za ahadi.',
        bullets: [
          { en: 'Pledge entries in the portal', sw: 'Kumbukumbu za ahadi kwenye portal' },
          { en: 'Donation entries linked to pledges', sw: 'Kumbukumbu za michango zilizounganishwa na ahadi' },
          { en: 'Donor details for context', sw: 'Maelezo ya wafadhili kwa muktadha' },
        ],
      },
      {
        heading: 'Keep related records connected',
        headingSw: 'Weka kumbukumbu zinazohusiana pamoja',
        body:
          'Pledge Groups give each appeal or collection round its own place, while pledge records remain available for review.',
        bodySw:
          'Pledge Groups hupa kila kampeni au duru ya ukusanyaji mahali pale, huku kumbukumbu za ahadi zikibaki kwa ukaguzi.',
        bullets: [
          { en: 'Pledge Groups in the portal', sw: 'Pledge Groups kwenye portal' },
          { en: 'Donor records beside pledge records', sw: 'Kumbukumbu za wafadhili karibu na kumbukumbu za ahadi' },
          { en: 'Donation entries with the pledge', sw: 'Kumbukumbu za michango pamoja na ahadi' },
        ],
      },
      {
        heading: 'View pledge activity',
        headingSw: 'Ona shughuli za ahadi',
        body:
          'Live Pledging is a verified portal area for viewing pledge activity during an appeal.',
        bodySw:
          'Live Pledging ni eneo lililothibitishwa kwenye portal la kuona shughuli za ahadi wakati wa kampeni.',
        bullets: [
          { en: 'Live Pledging in the web portal', sw: 'Live Pledging kwenye portal ya wavuti' },
          { en: 'Useful during an active appeal', sw: 'Inafaa wakati wa kampeni inayoendelea' },
          { en: 'Reviewed with the pledge record', sw: 'Hukaguliwa pamoja na kumbukumbu ya ahadi' },
        ],
      },
    ],
    cards: [
      {
        title: 'Pledge Groups',
        titleSw: 'Vikundi vya ahadi',
        body: 'Separate pledges by appeal or collection round.',
        bodySw: 'Tenganisha ahadi kwa kampeni au duru ya ukusanyaji.',
      },
      {
        title: 'Donor records',
        titleSw: 'Kumbukumbu za wafadhili',
        body: 'Keep donor context beside the pledge entry.',
        bodySw: 'Weka maelezo ya mfadhili karibu na kumbukumbu ya ahadi.',
      },
      {
        title: 'Live Pledging',
        titleSw: 'Utoaji wa ahadi wa moja kwa moja',
        body: 'View pledge activity in the portal.',
        bodySw: 'Ona shughuli za ahadi kwenye portal.',
      },
    ],
  },
  {
    slug: 'live-pledging',
    eyebrow: 'Features · Live Pledging',
    eyebrowSw: 'Vipengele · Utoaji wa ahadi wa moja kwa moja',
    title: 'Live Pledging',
    titleSw: 'Utoaji wa ahadi wa moja kwa moja',
    intro:
      'A verified portal area for viewing pledge activity as part of the pledge workflow.',
    introSw:
      'Eneo lililothibitishwa kwenye portal la kuona shughuli za ahadi kama sehemu ya mtiririko wa ahadi.',
    sections: [
      {
        heading: 'See pledge activity in the portal',
        headingSw: 'Ona shughuli za ahadi kwenye portal',
        body:
          'Live Pledging is listed in the web portal alongside Pledges and Pledge Groups. Use it while an appeal is active.',
        bodySw:
          'Live Pledging imeonyeshwa kwenye portal ya wavuti pamoja na Pledges na Pledge Groups. Itumie kampeni inapokuwa inaendelea.',
        bullets: [
          { en: 'Available in the web portal', sw: 'Inapatikana kwenye portal ya wavuti' },
          { en: 'Part of the pledge workflow', sw: 'Sehemu ya mtiririko wa ahadi' },
          { en: 'Useful during an appeal', sw: 'Inafaa wakati wa kampeni' },
        ],
      },
      {
        heading: 'Keep the wider record',
        headingSw: 'Weka kumbukumbu pana',
        body:
          'Pledges, pledge donations, pledge donors and pledge groups remain separate record areas that can be reviewed together.',
        bodySw:
          'Ahadi, michango ya ahadi, wafadhili wa ahadi na vikundi vya ahadi hubaki maeneo tofauti ya kumbukumbu yanayoweza kukaguliwa pamoja.',
        bullets: [
          { en: 'Pledge records', sw: 'Kumbukumbu za ahadi' },
          { en: 'Donation and donor records', sw: 'Kumbukumbu za michango na wafadhili' },
          { en: 'Pledge Group context', sw: 'Muktadha wa Pledge Group' },
        ],
      },
      {
        heading: 'Follow up by SMS',
        headingSw: 'Fuatilia kwa SMS',
        body:
          'When a pledge needs follow-up, use the portal’s Scheduled SMS and SMS Logs to plan and check messages.',
        bodySw:
          'Ahadi inapohitaji ufuatiliaji, tumia Scheduled SMS na Kumbukumbu za SMS kwenye portal kupanga na kukagua ujumbe.',
        bullets: [
          { en: 'Scheduled SMS for follow-up', sw: 'SMS zilizopangwa kwa ufuatiliaji' },
          { en: 'SMS Logs for review', sw: 'Kumbukumbu za SMS kwa ukaguzi' },
          { en: 'Sender IDs for clarity', sw: 'Vitambulisho vya mtumaji kwa uwazi' },
        ],
      },
    ],
    cards: [
      {
        title: 'Portal area',
        titleSw: 'Eneo la portal',
        body: 'Live Pledging appears in the verified portal navigation.',
        bodySw: 'Live Pledging inaonekana kwenye urambazaji uliothibitishwa wa portal.',
      },
      {
        title: 'Pledge context',
        titleSw: 'Muktadha wa ahadi',
        body: 'Review activity beside pledge, donor and donation records.',
        bodySw: 'Kagua shughuli pamoja na kumbukumbu za ahadi, wafadhili na michango.',
      },
      {
        title: 'SMS follow-up',
        titleSw: 'Ufuatiliaji kwa SMS',
        body: 'Plan follow-up messages in the SMS tools area.',
        bodySw: 'Panga ujumbe wa ufuatiliaji kwenye eneo la zana za SMS.',
      },
    ],
  },
  {
    slug: 'bulk-sms',
    eyebrow: 'Features · Bulk SMS',
    eyebrowSw: 'Vipengele · SMS za wingi',
    title: 'Bulk SMS and scheduled SMS',
    titleSw: 'SMS za wingi na zilizopangwa',
    intro:
      'Verified SMS areas in the portal include SMS Logs, Scheduled SMS, Sender IDs, SMS Info Checks, SMS Assignment, SMS Purchases and SMS Subscriptions.',
    introSw:
      'Maeneo ya SMS yaliyothibitishwa kwenye portal ni pamoja na Kumbukumbu za SMS, SMS zilizopangwa, Vitambulisho vya mtumaji, Ukaguzi wa taarifa za SMS, Ugawaji wa SMS, Ununuzi wa SMS na Usajili wa SMS.',
    sections: [
      {
        heading: 'Plan and send messages',
        headingSw: 'Panga na utume ujumbe',
        body:
          'The portal has Scheduled SMS and a send-sms API area. Use these tools to prepare communication in advance.',
        bodySw:
          'Portal ina Scheduled SMS na eneo la API la kutuma SMS. Tumia zana hizi kuandaa mawasiliano mapema.',
        bullets: [
          { en: 'Scheduled SMS in the portal', sw: 'SMS zilizopangwa kwenye portal' },
          { en: 'send-sms API evidence', sw: 'Ushahidi wa API ya kutuma SMS' },
          { en: 'SMS Assignment for coordination', sw: 'SMS Assignment kwa uratibu' },
        ],
      },
      {
        heading: 'Manage sender identity',
        headingSw: 'Simamia utambulisho wa mtumaji',
        body:
          'Sender IDs and sender-id requests are verified areas for teams that need to identify outgoing messages.',
        bodySw:
          'Vitambulisho vya mtumaji na maombi ya kitambulisho cha mtumaji ni maeneo yaliyothibitishwa kwa timu zinazohitaji kutambua ujumbe unaotoka.',
        bullets: [
          { en: 'Sender IDs area', sw: 'Eneo la Vitambulisho vya mtumaji' },
          { en: 'sender-id request API evidence', sw: 'Ushahidi wa API ya maombi ya kitambulisho cha mtumaji' },
          { en: 'SMS Info Checks', sw: 'Ukaguzi wa taarifa za SMS' },
        ],
      },
      {
        heading: 'Review SMS activity',
        headingSw: 'Kagua shughuli za SMS',
        body:
          'SMS Logs, SMS Purchases and SMS Subscriptions give the team portal areas to review message and SMS account records.',
        bodySw:
          'Kumbukumbu za SMS, Ununuzi wa SMS na Usajili wa SMS hupa timu maeneo ya portal ya kukagua ujumbe na kumbukumbu za akaunti ya SMS.',
        bullets: [
          { en: 'SMS Logs for sent messages', sw: 'Kumbukumbu za SMS kwa ujumbe uliotumwa' },
          { en: 'SMS Purchases and Subscriptions', sw: 'Ununuzi na Usajili wa SMS' },
          { en: 'Portal-based review', sw: 'Ukaguzi kwenye portal' },
        ],
      },
    ],
    cards: [
      {
        title: 'Scheduled SMS',
        titleSw: 'SMS zilizopangwa',
        body: 'Prepare messages before the follow-up date.',
        bodySw: 'Andaa ujumbe kabla ya tarehe ya ufuatiliaji.',
      },
      {
        title: 'Sender IDs',
        titleSw: 'Vitambulisho vya mtumaji',
        body: 'Manage how outgoing messages are identified.',
        bodySw: 'Simamia jinsi ujumbe unaotoka unavyotambulika.',
      },
      {
        title: 'SMS Logs',
        titleSw: 'Kumbukumbu za SMS',
        body: 'Review sent messages in the portal.',
        bodySw: 'Kagua ujumbe uliotumwa kwenye portal.',
      },
    ],
  },
  {
    slug: 'reports',
    eyebrow: 'Features · Reports',
    eyebrowSw: 'Vipengele · Ripoti',
    title: 'Collection Reports',
    titleSw: 'Ripoti za Ukusanyaji',
    intro:
      'Review recorded pledge and donation information in the Collection Reports area of the portal.',
    introSw:
      'Kagua taarifa za ahadi na michango zilizorekodiwa kwenye eneo la Ripoti za Ukusanyaji la portal.',
    sections: [
      {
        heading: 'A report from recorded entries',
        headingSw: 'Ripoti kutoka kwenye kumbukumbu zilizorekodiwa',
        body:
          'Collection Reports is a verified portal area for reviewing the information already recorded in pledge and donation records.',
        bodySw:
          'Ripoti za Ukusanyaji ni eneo lililothibitishwa kwenye portal la kukagua taarifa zilizorekodiwa tayari kwenye kumbukumbu za ahadi na michango.',
        bullets: [
          { en: 'Collection Reports in the portal', sw: 'Ripoti za Ukusanyaji kwenye portal' },
          { en: 'Pledge and donation information', sw: 'Taarifa za ahadi na michango' },
          { en: 'Review before discussions', sw: 'Kagua kabla ya majadiliano' },
        ],
      },
      {
        heading: 'Keep the context nearby',
        headingSw: 'Weka muktadha karibu',
        body:
          'Pledge Groups, pledge donors and pledge donations help explain what each reported entry refers to.',
        bodySw:
          'Pledge Groups, wafadhili wa ahadi na michango ya ahadi husaidia kueleza kila kumbukumbu iliyoripotiwa inahusu nini.',
        bullets: [
          { en: 'Pledge Group context', sw: 'Muktadha wa Pledge Group' },
          { en: 'Donor details', sw: 'Maelezo ya wafadhili' },
          { en: 'Donation entries', sw: 'Kumbukumbu za michango' },
        ],
      },
      {
        heading: 'Use reports in group reviews',
        headingSw: 'Tumia ripoti kwenye tathmini za kikundi',
        body:
          'Open the report during a team review and check figures against the related records before relying on them.',
        bodySw:
          'Fungua ripoti wakati wa tathmini ya timu na ukagua namba dhidi ya kumbukumbu zinazohusiana kabla ya kuzitumia.',
        bullets: [
          { en: 'Shared portal view', sw: 'Mtazamo wa pamoja kwenye portal' },
          { en: 'Check figures against records', sw: 'Angalia namba dhidi ya kumbukumbu' },
          { en: 'Follow up with SMS if needed', sw: 'Fuatilia kwa SMS ikihitajika' },
        ],
      },
    ],
    cards: [
      {
        title: 'Collection Reports',
        titleSw: 'Ripoti za Ukusanyaji',
        body: 'The verified reports area in the portal.',
        bodySw: 'Eneo la ripoti lililothibitishwa kwenye portal.',
      },
      {
        title: 'Record context',
        titleSw: 'Muktadha wa kumbukumbu',
        body: 'Donors and pledge groups explain each entry.',
        bodySw: 'Wafadhili na vikundi vya ahadi hueleza kila kumbukumbu.',
      },
      {
        title: 'Team review',
        titleSw: 'Tathmini ya timu',
        body: 'Use the report as a reference in discussions.',
        bodySw: 'Tumia ripoti kama chanzo cha majadiliano.',
      },
    ],
  },
  {
    slug: 'users',
    eyebrow: 'Features · Users',
    eyebrowSw: 'Vipengele · Watumiaji',
    title: 'Users and access',
    titleSw: 'Watumiaji na ufikiaji',
    intro:
      'The portal includes a Users area. Admin and Super Admin are the roles observed in the product.',
    introSw:
      'Portal inajumuisha eneo la Watumiaji. Admin na Super Admin ndio majukumu yaliyoonekana kwenye bidhaa.',
    sections: [
      {
        heading: 'Manage user records',
        headingSw: 'Simamia kumbukumbu za watumiaji',
        body:
          'Users is a verified portal area, with API evidence for users. Keep the account details your group uses accurate.',
        bodySw:
          'Watumiaji ni eneo lililothibitishwa kwenye portal, lenye ushahidi wa API kwa watumiaji. Weka maelezo ya akaunti yanayotumiwa na kikundi chako kuwa sahihi.',
        bullets: [
          { en: 'Users area in the portal', sw: 'Eneo la Watumiaji kwenye portal' },
          { en: 'users API evidence', sw: 'Ushahidi wa API ya watumiaji' },
          { en: 'Accurate account details', sw: 'Maelezo sahihi ya akaunti' },
        ],
      },
      {
        heading: 'Admin and Super Admin',
        headingSw: 'Admin na Super Admin',
        body:
          'These are the two roles observed in the portal. Descriptions here stay limited to what the product shows.',
        bodySw:
          'Haya ni majukumu mawili yaliyoonekana kwenye portal. Maelezo hapa yanabaki kwenye yale yanayoonyeshwa na bidhaa.',
        bullets: [
          { en: 'Admin role observed', sw: 'Jukumu la Admin lilionekana' },
          { en: 'Super Admin role observed', sw: 'Jukumu la Super Admin lilionekana' },
          { en: 'No unverified role claims', sw: 'Hakuna madai ya majukumu yasiyothibitishwa' },
        ],
      },
      {
        heading: 'Coordinate SMS work',
        headingSw: 'Ratibu kazi za SMS',
        body:
          'SMS Assignment is a verified portal area that can be considered alongside user responsibilities.',
        bodySw:
          'SMS Assignment ni eneo lililothibitishwa kwenye portal linaloweza kuzingatiwa pamoja na majukumu ya watumiaji.',
        bullets: [
          { en: 'SMS Assignment in the portal', sw: 'SMS Assignment kwenye portal' },
          { en: 'Clear ownership of messages', sw: 'Umiliki wazi wa ujumbe' },
          { en: 'SMS Logs for review', sw: 'Kumbukumbu za SMS kwa ukaguzi' },
        ],
      },
    ],
    cards: [
      {
        title: 'Users',
        titleSw: 'Watumiaji',
        body: 'The verified portal area for user records.',
        bodySw: 'Eneo lililothibitishwa kwenye portal kwa kumbukumbu za watumiaji.',
      },
      {
        title: 'Admin',
        titleSw: 'Admin',
        body: 'An observed role in the portal.',
        bodySw: 'Jukumu lililionekana kwenye portal.',
      },
      {
        title: 'Super Admin',
        titleSw: 'Super Admin',
        body: 'An observed role in the portal.',
        bodySw: 'Jukumu lililionekana kwenye portal.',
      },
    ],
  },
  {
    slug: 'pledge-groups',
    eyebrow: 'Features · Pledge Groups',
    eyebrowSw: 'Vipengele · Vikundi vya ahadi',
    title: 'Pledge Groups',
    titleSw: 'Vikundi vya ahadi',
    intro:
      'Organise pledge records under named pledge groups in the portal.',
    introSw:
      'Panga kumbukumbu za ahadi chini ya vikundi vya ahadi vyenye majina kwenye portal.',
    sections: [
      {
        heading: 'Group related pledges',
        headingSw: 'Weka ahadi zinazohusiana pamoja',
        body:
          'Pledge Groups is a verified portal area for separating pledges by appeal, collection round or team focus.',
        bodySw:
          'Pledge Groups ni eneo lililothibitishwa kwenye portal la kutenganisha ahadi kwa kampeni, duru ya ukusanyaji au lengo la timu.',
        bullets: [
          { en: 'Pledge Groups in the portal', sw: 'Pledge Groups kwenye portal' },
          { en: 'pledge-groups API evidence', sw: 'Ushahidi wa API ya pledge-groups' },
          { en: 'A clear place for each appeal', sw: 'Mahali wazi kwa kila kampeni' },
        ],
      },
      {
        heading: 'Connect donors and donations',
        headingSw: 'Unganisha wafadhili na michango',
        body:
          'Pledge donors and pledge donations provide the related context for each group of pledge records.',
        bodySw:
          'Wafadhili wa ahadi na michango ya ahadi hutoa muktadha unaohusiana kwa kila kikundi cha kumbukumbu za ahadi.',
        bullets: [
          { en: 'pledge-donors API evidence', sw: 'Ushahidi wa API ya pledge-donors' },
          { en: 'pledge-donations API evidence', sw: 'Ushahidi wa API ya pledge-donations' },
          { en: 'Donor details with the record', sw: 'Maelezo ya mfadhili pamoja na kumbukumbu' },
        ],
      },
      {
        heading: 'Review by group',
        headingSw: 'Kagua kwa kikundi',
        body:
          'Use Collection Reports to review the recorded information for the pledge group you are discussing.',
        bodySw:
          'Tumia Ripoti za Ukusanyaji kukagua taarifa zilizorekodiwa kwa kikundi cha ahadi kinachojadiliwa.',
        bullets: [
          { en: 'Collection Reports area', sw: 'Eneo la Ripoti za Ukusanyaji' },
          { en: 'Group-level context', sw: 'Muktadha wa ngazi ya kikundi' },
          { en: 'SMS follow-up if needed', sw: 'Ufuatiliaji kwa SMS ikihitajika' },
        ],
      },
    ],
    cards: [
      {
        title: 'Appeal groups',
        titleSw: 'Vikundi vya kampeni',
        body: 'Separate pledges by appeal or round.',
        bodySw: 'Tenganisha ahadi kwa kampeni au duru.',
      },
      {
        title: 'Donor links',
        titleSw: 'Uhusiano wa wafadhili',
        body: 'Keep donor and donation context with each group.',
        bodySw: 'Weka maelezo ya wafadhili na michango pamoja na kila kikundi.',
      },
      {
        title: 'Group reports',
        titleSw: 'Ripoti za kikundi',
        body: 'Review recorded information in Collection Reports.',
        bodySw: 'Kagua taarifa zilizorekodiwa kwenye Ripoti za Ukusanyaji.',
      },
    ],
  },
];

export const toolPages: InfoPage[] = [
  {
    slug: 'web-portal',
    eyebrow: 'Tools · Web Portal',
    eyebrowSw: 'Zana · Portal ya wavuti',
    title: 'Web portal',
    titleSw: 'Portal ya wavuti',
    intro:
      'The verified PesaJamaa portal includes Dashboard, Pledges, Live Pledging, SMS Logs, Scheduled SMS, Sender IDs, SMS Info Checks, SMS Assignment, SMS Purchases, SMS Subscriptions, Users, Collection Reports, Pledge Groups, Preferences and Import.',
    introSw:
      'Portal ya PesaJamaa iliyothibitishwa inajumuisha Dashboard, Pledges, Live Pledging, Kumbukumbu za SMS, SMS zilizopangwa, Vitambulisho vya mtumaji, Ukaguzi wa taarifa za SMS, Ugawaji wa SMS, Ununuzi wa SMS, Usajili wa SMS, Watumiaji, Ripoti za Ukusanyaji, Pledge Groups, Mapendeleo na Kuingiza data.',
    sections: [
      {
        heading: 'Pledge workspace',
        headingSw: 'Eneo la ahadi',
        body:
          'Dashboard, Pledges, Live Pledging and Pledge Groups are the verified pledge-related portal areas.',
        bodySw:
          'Dashboard, Pledges, Live Pledging na Pledge Groups ni maeneo yaliyothibitishwa ya portal yanayohusiana na ahadi.',
        bullets: [
          { en: 'Dashboard', sw: 'Dashboard' },
          { en: 'Pledges and Live Pledging', sw: 'Ahadi na Live Pledging' },
          { en: 'Pledge Groups', sw: 'Vikundi vya ahadi' },
        ],
      },
      {
        heading: 'SMS workspace',
        headingSw: 'Eneo la SMS',
        body:
          'The portal includes SMS Logs, Scheduled SMS, Sender IDs, SMS Info Checks, SMS Assignment, SMS Purchases and SMS Subscriptions.',
        bodySw:
          'Portal inajumuisha Kumbukumbu za SMS, SMS zilizopangwa, Vitambulisho vya mtumaji, Ukaguzi wa taarifa za SMS, Ugawaji wa SMS, Ununuzi wa SMS na Usajili wa SMS.',
        bullets: [
          { en: 'SMS Logs and Scheduled SMS', sw: 'Kumbukumbu za SMS na SMS zilizopangwa' },
          { en: 'Sender IDs and SMS Info Checks', sw: 'Vitambulisho vya mtumaji na Ukaguzi wa taarifa za SMS' },
          { en: 'SMS Purchases and SMS Subscriptions', sw: 'Ununuzi wa SMS na Usajili wa SMS' },
        ],
      },
      {
        heading: 'Administration and data',
        headingSw: 'Utawala na data',
        body:
          'Users, Collection Reports, Preferences and Import complete the verified portal areas described here.',
        bodySw:
          'Watumiaji, Ripoti za Ukusanyaji, Mapendeleo na Kuingiza data vinakamilisha maeneo yaliyothibitishwa ya portal yanayoelezwa hapa.',
        bullets: [
          { en: 'Users and Collection Reports', sw: 'Watumiaji na Ripoti za Ukusanyaji' },
          { en: 'Preferences', sw: 'Mapendeleo' },
          { en: 'Import', sw: 'Kuingiza data' },
        ],
      },
    ],
    cards: [
      {
        title: 'Browser-based',
        titleSw: 'Katika kivinjari',
        body: 'Use the verified PesaJamaa portal in a web browser.',
        bodySw: 'Tumia portal ya PesaJamaa iliyothibitishwa kwenye kivinjari.',
      },
      {
        title: 'Pledges and SMS',
        titleSw: 'Ahadi na SMS',
        body: 'Review pledge records and SMS portal areas.',
        bodySw: 'Kagua kumbukumbu za ahadi na maeneo ya SMS kwenye portal.',
      },
      {
        title: 'Reports and users',
        titleSw: 'Ripoti na watumiaji',
        body: 'Work in Collection Reports and Users.',
        bodySw: 'Fanya kazi kwenye Ripoti za Ukusanyaji na Watumiaji.',
      },
    ],
  },
  {
    slug: 'android-app',
    eyebrow: 'Tools · Android App',
    eyebrowSw: 'Zana · Programu ya Android',
    title: 'Companion Android app',
    titleSw: 'Programu ya Android inayosaidia',
    intro:
      'PesaJamaa has a companion Android app listed on Google Play as com.brickmas.pesajamaa. The listing was updated Apr 19, 2026 and is categorised as Lifestyle.',
    introSw:
      'PesaJamaa ina programu ya Android inayosaidia kwenye Google Play yenye kitambulisho com.brickmas.pesajamaa. Orodha hiyo ilisasishwa Apr 19, 2026 na iko katika kitengo cha Lifestyle.',
    sections: [
      {
        heading: 'What the listing says',
        headingSw: 'Tamko la orodha',
        body:
          'The Play Store description calls PesaJamaa "a unified digital financial management, advisory and inclusion platform" and also "a unified digital platform for transparent community finance." This is listing language, not a detailed feature list.',
        bodySw:
          'Maelezo ya Play Store yanaita PesaJamaa "jukwaa lililounganishwa la usimamizi wa kifedha, ushauri na ujumuishwaji" na pia "jukwaa lililounganishwa la fedha za jamii zenye uwazi." Haya ni maneno ya orodha, si orodha ya kina ya vipengele.',
        bullets: [
          { en: 'Google Play listing', sw: 'Orodha ya Google Play' },
          { en: 'Companion app package: com.brickmas.pesajamaa', sw: 'Kifurushi cha programu inayosaidia: com.brickmas.pesajamaa' },
          { en: 'Listing updated Apr 19, 2026', sw: 'Orodha ilisasishwa Apr 19, 2026' },
        ],
      },
      {
        heading: 'Data declaration on the listing',
        headingSw: 'Tamko la data kwenye orodha',
        body:
          'The listing declares "No data collected" and "No data shared with third parties." Those are the declarations shown on the Play Store listing.',
        bodySw:
          'Orodha inatangaza "Hakuna data inayokusanywa" na "Hakuna data inayoshirikiwa na wahusika wengine." Haya ni matamko yaliyoonyeshwa kwenye orodha ya Play Store.',
        bullets: [
          { en: 'Play Store declaration', sw: 'Tamko la Play Store' },
          { en: 'Applies to the companion app listing', sw: 'Linalenga orodha ya programu inayosaidia' },
          { en: 'Check the live listing for current wording', sw: 'Kagua orodha ya sasa kwa maneno yaliyopo' },
        ],
      },
      {
        heading: 'Open the listing',
        headingSw: 'Fungua orodha',
        body:
          'Review the current Google Play listing before relying on any app description or update detail.',
        bodySw:
          'Kagua orodha ya sasa ya Google Play kabla ya kutegemea maelezo au taarifa ya sasisho la programu.',
        bullets: [
          { en: 'Companion Android app', sw: 'Programu ya Android inayosaidia' },
          { en: 'Lifestyle category', sw: 'Kitengo cha Lifestyle' },
          { en: 'Play Store link in the card below', sw: 'Kiungo cha Play Store kwenye kadi iliyo hapa chini' },
        ],
      },
    ],
    cards: [
      {
        title: 'Google Play listing',
        titleSw: 'Orodha ya Google Play',
        body: 'Open the PesaJamaa companion app listing.',
        bodySw: 'Fungua orodha ya programu ya PesaJamaa inayosaidia.',
        href: 'https://play.google.com/store/apps/details?id=com.brickmas.pesajamaa',
      },
      {
        title: 'Package ID',
        titleSw: 'Kitambulisho cha kifurushi',
        body: 'com.brickmas.pesajamaa',
        bodySw: 'com.brickmas.pesajamaa',
      },
      {
        title: 'Listing details',
        titleSw: 'Maelezo ya orodha',
        body: 'Lifestyle category; listing updated Apr 19, 2026.',
        bodySw: 'Kitengo cha Lifestyle; orodha ilisasishwa Apr 19, 2026.',
      },
    ],
  },
  {
    slug: 'sms-tools',
    eyebrow: 'Tools · SMS Tools',
    eyebrowSw: 'Zana · Zana za SMS',
    title: 'SMS tools',
    titleSw: 'Zana za SMS',
    intro:
      'Verified SMS portal areas: SMS Logs, Scheduled SMS, Sender IDs, SMS Info Checks, SMS Assignment, SMS Purchases and SMS Subscriptions.',
    introSw:
      'Maeneo yaliyothibitishwa ya SMS kwenye portal: Kumbukumbu za SMS, SMS zilizopangwa, Vitambulisho vya mtumaji, Ukaguzi wa taarifa za SMS, Ugawaji wa SMS, Ununuzi wa SMS na Usajili wa SMS.',
    sections: [
      {
        heading: 'Plan messages',
        headingSw: 'Panga ujumbe',
        body:
          'Scheduled SMS and SMS Assignment are the portal areas for planning messages and coordinating who handles them.',
        bodySw:
          'SMS zilizopangwa na SMS Assignment ni maeneo ya portal ya kupanga ujumbe na kuratibu anayezishughulikia.',
        bullets: [
          { en: 'Scheduled SMS', sw: 'SMS zilizopangwa' },
          { en: 'SMS Assignment', sw: 'Ugawaji wa SMS' },
          { en: 'send-sms API evidence', sw: 'Ushahidi wa API ya kutuma SMS' },
        ],
      },
      {
        heading: 'Manage sender IDs',
        headingSw: 'Simamia vitambulisho vya mtumaji',
        body:
          'Sender IDs and sender-id requests are verified in the portal and API evidence. SMS Info Checks is also a verified portal area.',
        bodySw:
          'Vitambulisho vya mtumaji na maombi ya kitambulisho cha mtumaji vimeonekana kwenye portal na kwenye ushahidi wa API. Ukaguzi wa taarifa za SMS pia ni eneo lililothibitishwa kwenye portal.',
        bullets: [
          { en: 'Sender IDs area', sw: 'Eneo la Vitambulisho vya mtumaji' },
          { en: 'sender-id request API evidence', sw: 'Ushahidi wa API ya maombi ya kitambulisho cha mtumaji' },
          { en: 'SMS Info Checks', sw: 'Ukaguzi wa taarifa za SMS' },
        ],
      },
      {
        heading: 'Review SMS records',
        headingSw: 'Kagua kumbukumbu za SMS',
        body:
          'SMS Logs, SMS Purchases and SMS Subscriptions provide portal areas for reviewing sent messages and SMS account records.',
        bodySw:
          'Kumbukumbu za SMS, Ununuzi wa SMS na Usajili wa SMS hutoa maeneo ya portal ya kukagua ujumbe uliotumwa na kumbukumbu za akaunti ya SMS.',
        bullets: [
          { en: 'SMS Logs', sw: 'Kumbukumbu za SMS' },
          { en: 'SMS Purchases', sw: 'Ununuzi wa SMS' },
          { en: 'SMS Subscriptions', sw: 'Usajili wa SMS' },
        ],
      },
    ],
    cards: [
      {
        title: 'Scheduled SMS',
        titleSw: 'SMS zilizopangwa',
        body: 'Prepare messages ahead of follow-up.',
        bodySw: 'Andaa ujumbe kabla ya ufuatiliaji.',
      },
      {
        title: 'Sender IDs',
        titleSw: 'Vitambulisho vya mtumaji',
        body: 'Manage sender identification in the portal.',
        bodySw: 'Simamia utambulisho wa mtumaji kwenye portal.',
      },
      {
        title: 'SMS Logs',
        titleSw: 'Kumbukumbu za SMS',
        body: 'Review messages recorded in the portal.',
        bodySw: 'Kagua ujumbe uliorekodiwa kwenye portal.',
      },
    ],
  },
  {
    slug: 'import-and-preferences',
    eyebrow: 'Tools · Import & Preferences',
    eyebrowSw: 'Zana · Kuingiza data na Mapendeleo',
    title: 'Import and Preferences',
    titleSw: 'Kuingiza data na Mapendeleo',
    intro:
      'Import and Preferences are verified portal areas. Payment-method labels are selected manually from a fixed set of names.',
    introSw:
      'Kuingiza data na Mapendeleo ni maeneo yaliyothibitishwa kwenye portal. Majina ya njia za malipo huchaguliwa kwa mikono kutoka kwenye orodha maalum.',
    sections: [
      {
        heading: 'Import',
        headingSw: 'Kuingiza data',
        body:
          'Import is a verified portal area. Review the resulting entries in the related pledge, donor and donation records.',
        bodySw:
          'Kuingiza data ni eneo lililothibitishwa kwenye portal. Kagua kumbukumbu zinazotokana na uingizaji kwenye ahadi, wafadhili na michango.',
        bullets: [
          { en: 'Import area in the portal', sw: 'Eneo la Kuingiza data kwenye portal' },
          { en: 'Review imported pledge records', sw: 'Kagua kumbukumbu za ahadi zilizoingizwa' },
          { en: 'Check donor and donation context', sw: 'Angalia muktadha wa wafadhili na michango' },
        ],
      },
      {
        heading: 'Preferences',
        headingSw: 'Mapendeleo',
        body:
          'Preferences is a verified portal area. Use the settings the portal exposes and ask support on WhatsApp if a setting is unclear.',
        bodySw:
          'Mapendeleo ni eneo lililothibitishwa kwenye portal. Tumia mipangilio inayoonyeshwa na portal na uulize usaidizi kwa WhatsApp kama mpangilio wowote si wazi.',
        bullets: [
          { en: 'Preferences area in the portal', sw: 'Eneo la Mapendeleo kwenye portal' },
          { en: 'Use exposed settings only', sw: 'Tumia tu mipangilio inayoonyeshwa' },
          { en: 'Ask support on WhatsApp', sw: 'Uliza usaidizi kwa WhatsApp' },
        ],
      },
      {
        heading: 'Payment-method labels',
        headingSw: 'Majina ya njia za malipo',
        body:
          'The manually selected labels are Cash, M-Pesa, TigoPesa, AirtelMoney, HaloPesa, T-Pesa, EzyPesa, Bank and Others.',
        bodySw:
          'Majina yanayochaguliwa kwa mikono ni Cash, M-Pesa, TigoPesa, AirtelMoney, HaloPesa, T-Pesa, EzyPesa, Bank na Others.',
        bullets: [
          { en: 'Cash, Bank and Others', sw: 'Cash, Bank na Others' },
          { en: 'M-Pesa, TigoPesa and AirtelMoney', sw: 'M-Pesa, TigoPesa na AirtelMoney' },
          { en: 'HaloPesa, T-Pesa and EzyPesa', sw: 'HaloPesa, T-Pesa na EzyPesa' },
        ],
      },
    ],
    cards: [
      {
        title: 'Import',
        titleSw: 'Kuingiza data',
        body: 'A verified portal area for bringing records in.',
        bodySw: 'Eneo lililothibitishwa kwenye portal la kuingiza kumbukumbu.',
      },
      {
        title: 'Preferences',
        titleSw: 'Mapendeleo',
        body: 'A verified portal area for settings.',
        bodySw: 'Eneo lililothibitishwa kwenye portal kwa mipangilio.',
      },
      {
        title: 'Manual labels',
        titleSw: 'Majina ya mikono',
        body: 'Cash, M-Pesa, TigoPesa, AirtelMoney, HaloPesa, T-Pesa, EzyPesa, Bank, Others.',
        bodySw: 'Cash, M-Pesa, TigoPesa, AirtelMoney, HaloPesa, T-Pesa, EzyPesa, Bank, Others.',
      },
    ],
  },
];
