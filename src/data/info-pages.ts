import type { InfoPage } from './types';

export const legalPages: InfoPage[] = [
  {
    slug: 'privacy',
    eyebrow: 'Legal · Privacy',
    eyebrowSw: 'Kisheria · Faragha',
    title: 'Privacy',
    titleSw: 'Faragha',
    intro:
      'This summary explains the records shown in the PesaJamaa portal, the data declaration on the companion Android app, and the storage used by this website.',
    introSw:
      'Muhtasari huu unaeleza kumbukumbu zinazonyeshwa kwenye portal ya PesaJamaa, tamko la data kwenye programu ya Android inayosaidia, na hifadhi inayotumiwa na tovuti hii.',
    sections: [
      {
        heading: 'Records in the portal',
        headingSw: 'Kumbukumbu kwenye portal',
        body:
          'The portal includes Pledges, pledge donations, pledge donors, Pledge Groups, Scheduled SMS, SMS records, SMS purchases, SMS subscriptions and Users. Use these records for your group’s own administration.',
        bodySw:
          'Portal inajumuisha Pledges, michango ya ahadi, wafadhili wa ahadi, Pledge Groups, SMS zilizopangwa, kumbukumbu za SMS, ununuzi wa SMS, usajili wa SMS na Watumiaji. Tumia kumbukumbu hizi kwa utawala wa kikundi chako.',
        bullets: [
          { en: 'Pledge, donor and donation records', sw: 'Kumbukumbu za ahadi, wafadhili na michango' },
          { en: 'SMS Logs and Scheduled SMS', sw: 'Kumbukumbu za SMS na SMS zilizopangwa' },
          { en: 'Users with Admin and Super Admin roles', sw: 'Watumiaji wenye majukumu ya Admin na Super Admin' },
        ],
      },
      {
        heading: 'Companion app declaration',
        headingSw: 'Tamko la programu inayosaidia',
        body:
          'The Google Play listing for com.brickmas.pesajamaa declares "No data collected" and "No data shared with third parties." That statement refers to the Play Store listing.',
        bodySw:
          'Orodha ya Google Play ya com.brickmas.pesajamaa inatangaza "Hakuna data inayokusanywa" na "Hakuna data inayoshirikiwa na wahusika wengine." Tamko hilo linahusu orodha ya Play Store.',
        bullets: [
          { en: 'Play Store declaration', sw: 'Tamko la Play Store' },
          { en: 'Listing updated Apr 19, 2026', sw: 'Orodha ilisasishwa Apr 19, 2026' },
          { en: 'Check the live listing for current wording', sw: 'Kagua orodha ya sasa kwa maneno yaliyopo' },
        ],
      },
      {
        heading: 'Browser storage on this site',
        headingSw: 'Hifadhi kwenye kivinjari',
        body:
          'This marketing site stores the selected language in localStorage. The question popup uses no persistent storage and can appear once per page view. The site also loads Google Fonts.',
        bodySw:
          'Tovuti hii ya matangazo huhifadhi lugha iliyochaguliwa kwenye localStorage. Dirisha la swali halitumii hifadhi ya kudumu na linaweza kuonekana mara moja kwa kila ukurasa. Pia hupakia Google Fonts.',
        bullets: [
          { en: 'Language choice stored in localStorage', sw: 'Chaguo la lugha huhifadhiwa kwenye localStorage' },
          { en: 'Question popup uses no persistent storage', sw: 'Dirisha la swali halitumii hifadhi ya kudumu' },
          { en: 'Fonts requested from Google domains', sw: 'Fonti huombwa kutoka kwa vikoa vya Google' },
        ],
      },
      {
        heading: 'Questions',
        headingSw: 'Maswali',
        body:
          'For privacy questions about portal records or the app listing, contact PesaJamaa on WhatsApp.',
        bodySw:
          'Kwa maswali ya faragha kuhusu kumbukumbu za portal au orodha ya programu, wasiliana na PesaJamaa kwa WhatsApp.',
        bullets: [
          { en: 'WhatsApp support', sw: 'Usaidizi wa WhatsApp' },
          { en: 'https://wa.me/255616524726', sw: 'https://wa.me/255616524726' },
          { en: 'Ask before sharing records with others', sw: 'Uliza kabla ya kushiriki kumbukumbu na wengine' },
        ],
      },
    ],
    cards: [
      {
        title: 'Contact on WhatsApp',
        titleSw: 'Wasiliana kwa WhatsApp',
        body: 'Ask the team about portal records or the app listing.',
        bodySw: 'Uliza timu kuhusu kumbukumbu za portal au orodha ya programu.',
        href: 'https://wa.me/255616524726',
      },
      {
        title: 'Security',
        titleSw: 'Usalama',
        body: 'See the account and record guidance.',
        bodySw: 'Ona mwongozo wa akaunti na kumbukumbu.',
        href: '/legal/security',
      },
      {
        title: 'Cookie notes',
        titleSw: 'Maelezo ya vidakuzi',
        body: 'Read how this website stores settings.',
        bodySw: 'Soma jinsi tovuti hii inavyohifadhi mipangilio.',
        href: '/legal/cookies',
      },
    ],
  },
  {
    slug: 'terms',
    eyebrow: 'Legal · Terms',
    eyebrowSw: 'Kisheria · Masharti',
    title: 'Terms of Service',
    titleSw: 'Masharti ya Huduma',
    intro:
      'These terms describe responsible use of the PesaJamaa website and portal. Ask questions on WhatsApp before inviting others or importing records.',
    introSw:
      'Masharti haya yanaeleza matumizi yaliyofaa ya tovuti na portal ya PesaJamaa. Uliza maswali kwa WhatsApp kabla ya kualika wengine au kuingiza kumbukumbu.',
    sections: [
      {
        heading: 'Use the portal responsibly',
        headingSw: 'Tumia portal kwa uwajibikaji',
        body:
          'Use the verified portal areas for records your group is authorised to manage and keep the information accurate.',
        bodySw:
          'Tumia maeneo yaliyothibitishwa ya portal kwa kumbukumbu ambazo kikundi chako kimeruhusiwa kusimamia na weka taarifa kuwa sahihi.',
        bullets: [
          { en: 'Enter accurate pledge and donor details', sw: 'Ingiza maelezo sahihi ya ahadi na wafadhili' },
          { en: 'Keep login details private', sw: 'Weka siri za kuingia kuwa za faragha' },
          { en: 'Do not publish another group’s records', sw: 'Usichapishe kumbukumbu za kikundi kingine' },
        ],
      },
      {
        heading: 'Records and communication',
        headingSw: 'Kumbukumbu na mawasiliano',
        body:
          'The portal shows pledge, donation, donor, SMS and collection report records. Check those records before relying on a figure.',
        bodySw:
          'Portal inaonyesha kumbukumbu za ahadi, michango, wafadhili, SMS na ripoti za ukusanyaji. Angalia kumbukumbu hizo kabla ya kutegemea namba.',
        bullets: [
          { en: 'Review Collection Reports with your team', sw: 'Kagua Ripoti za Ukusanyaji pamoja na timu yako' },
          { en: 'Check SMS Logs after sending', sw: 'Angalia Kumbukumbu za SMS baada ya kutuma' },
          { en: 'Raise record questions on WhatsApp', sw: 'Wasilisha maswali ya kumbukumbu kwa WhatsApp' },
        ],
      },
      {
        heading: 'Accounts',
        headingSw: 'Akaunti',
        body:
          'Admin and Super Admin are the roles observed in the portal. Account holders decide who uses their credentials.',
        bodySw:
          'Admin na Super Admin ndio majukumu yaliyoonekana kwenye portal. Wamiliki wa akaunti huamua nani anazitumia siri zao za kuingia.',
        bullets: [
          { en: 'Use only authorised accounts', sw: 'Tumia akaunti zilizoidhinishwa tu' },
          { en: 'Do not share login details', sw: 'Usishiriki siri za kuingia' },
          { en: 'Report unexpected access on WhatsApp', sw: 'Ripoti ufikiaji usiotarajiwa kwa WhatsApp' },
        ],
      },
      {
        heading: 'Changes to the service',
        headingSw: 'Mabadiliko ya huduma',
        body:
          'Product areas and listings can change. Check the current pages and contact the team if something is unclear.',
        bodySw:
          'Maeneo ya bidhaa na orodha yanaweza kubadilika. Angalia kurasa za sasa na uwasiliane na timu ikiwa kitu si wazi.',
        bullets: [
          { en: 'Check current portal pages', sw: 'Angalia kurasa za sasa za portal' },
          { en: 'Check the current Play Store listing', sw: 'Angalia orodha ya sasa ya Play Store' },
          { en: 'Ask the team on WhatsApp', sw: 'Uliza timu kwa WhatsApp' },
        ],
      },
    ],
    cards: [
      {
        title: 'Privacy',
        titleSw: 'Faragha',
        body: 'Read how records, app data and browser storage are described.',
        bodySw: 'Soma jinsi kumbukumbu, data ya programu na hifadhi ya kivinjari vinavyoelezwa.',
        href: '/legal/privacy',
      },
      {
        title: 'Security',
        titleSw: 'Usalama',
        body: 'Review account guidance and record checks.',
        bodySw: 'Kagua mwongozo wa akaunti na ukaguzi wa kumbukumbu.',
        href: '/legal/security',
      },
      {
        title: 'Contact',
        titleSw: 'Mawasiliano',
        body: 'Questions? Message the team on WhatsApp.',
        bodySw: 'Maswali? Tumia ujumbe kwa timu kupitia WhatsApp.',
        href: 'https://wa.me/255616524726',
      },
    ],
  },
  {
    slug: 'security',
    eyebrow: 'Legal · Security',
    eyebrowSw: 'Kisheria · Usalama',
    title: 'Security',
    titleSw: 'Usalama',
    intro:
      'This page describes careful account use and record checks. It does not claim unverified certifications or guarantees.',
    introSw:
      'Ukurasa huu unaeleza matumizi ya uangalifu ya akaunti na ukaguzi wa kumbukumbu. Haulingani vyeti au ahadi zisizothibitishwa.',
    sections: [
      {
        heading: 'Account access',
        headingSw: 'Ufikiaji wa akaunti',
        body:
          'Admin and Super Admin are the roles observed in the portal. Use only the accounts your group has authorised.',
        bodySw:
          'Admin na Super Admin ndio majukumu yaliyoonekana kwenye portal. Tumia tu akaunti ambazo kikundi chako kimezidhinisha.',
        bullets: [
          { en: 'Use private credentials', sw: 'Tumia siri za kuingia za faragha' },
          { en: 'Limit access to authorised users', sw: 'Weka ufikiaji kwa watumiaji walioidhinishwa' },
          { en: 'Report unexpected access on WhatsApp', sw: 'Ripoti ufikiaji usiotarajiwa kwa WhatsApp' },
        ],
      },
      {
        heading: 'Record integrity',
        headingSw: 'Uadilifu wa kumbukumbu',
        body:
          'Keep pledge, donor and donation entries accurate. Collection Reports and SMS Logs can be reviewed when a figure needs checking.',
        bodySw:
          'Weka kumbukumbu za ahadi, wafadhili na michango kuwa sahihi. Ripoti za Ukusanyaji na Kumbukumbu za SMS zinaweza kukaguliwa namba inapohitaji kuthibitishwa.',
        bullets: [
          { en: 'Check donor details before saving', sw: 'Angalia maelezo ya mfadhili kabla ya kuhifadhi' },
          { en: 'Review Collection Reports with your team', sw: 'Kagua Ripoti za Ukusanyaji pamoja na timu yako' },
          { en: 'Use SMS Logs to review sent messages', sw: 'Tumia Kumbukumbu za SMS kukagua ujumbe uliotumwa' },
        ],
      },
      {
        heading: 'App listing declaration',
        headingSw: 'Tamko la orodha ya programu',
        body:
          'The Play Store listing states "No data collected" and "No data shared with third parties" for the companion Android app. Confirm the current listing before relying on that statement.',
        bodySw:
          'Orodha ya Play Store inasema "Hakuna data inayokusanywa" na "Hakuna data inayoshirikiwa na wahusika wengine" kwa programu ya Android inayosaidia. Thibitisha orodha ya sasa kabla ya kutegemea tamko hilo.',
        bullets: [
          { en: 'Google Play listing', sw: 'Orodha ya Google Play' },
          { en: 'com.brickmas.pesajamaa', sw: 'com.brickmas.pesajamaa' },
          { en: 'Listing updated Apr 19, 2026', sw: 'Orodha ilisasishwa Apr 19, 2026' },
        ],
      },
      {
        heading: 'Report a concern',
        headingSw: 'Ripoti wasiwasi',
        body:
          'If something looks wrong, message PesaJamaa on WhatsApp with the portal area and a short description.',
        bodySw:
          'Ikiwa kitu kinaonekana si sawa, tuma ujumbe kwa PesaJamaa kupitia WhatsApp ukitaja eneo la portal na maelezo mafupi.',
        bullets: [
          { en: 'WhatsApp support', sw: 'Usaidizi wa WhatsApp' },
          { en: 'Do not send passwords', sw: 'Usitume siri za kuingia' },
          { en: 'Share record names, not sensitive details', sw: 'Shiriki majina ya kumbukumbu, si maelezo nyeti' },
        ],
      },
    ],
    cards: [
      {
        title: 'Privacy',
        titleSw: 'Faragha',
        body: 'See the portal record and app data summary.',
        bodySw: 'Ona muhtasari wa kumbukumbu za portal na data ya programu.',
        href: '/legal/privacy',
      },
      {
        title: 'Terms',
        titleSw: 'Masharti',
        body: 'Read the rules for responsible use.',
        bodySw: 'Soma kanuni za matumizi yaliyofaa.',
        href: '/legal/terms',
      },
      {
        title: 'Contact',
        titleSw: 'Mawasiliano',
        body: 'Report a concern on WhatsApp.',
        bodySw: 'Ripoti wasiwasi kwa WhatsApp.',
        href: 'https://wa.me/255616524726',
      },
    ],
  },
  {
    slug: 'cookies',
    eyebrow: 'Legal · Cookies',
    eyebrowSw: 'Kisheria · Vidakuzi',
    title: 'Cookie and storage notes',
    titleSw: 'Maelezo ya vidakuzi na hifadhi',
    intro:
      'This page describes browser storage and external resources used by this marketing website. Portal cookie behaviour is not described here beyond what the portal itself shows.',
    introSw:
      'Ukurasa huu unaeleza hifadhi ya kivinjari na rasilimali za nje zinazotumiwa na tovuti hii ya matangazo. Tabia ya vidakuzi vya portal haielezwi hapa zaidi ya kile portal yenyewe inachoonyesha.',
    sections: [
      {
        heading: 'Local storage',
        headingSw: 'Hifadhi ya ndani',
        body:
          'The site stores the selected language in localStorage so the chosen language can be applied on later visits.',
        bodySw:
          'Tovuti huhifadhi lugha iliyochaguliwa kwenye localStorage ili lugha hiyo itumike kwenye ziara za baadaye.',
        bullets: [
          { en: 'Language choice in localStorage', sw: 'Chaguo la lugha kwenye localStorage' },
          { en: 'Stored on your device', sw: 'Imehifadhiwa kwenye kifaa chako' },
          { en: 'Used for display only', sw: 'Hutumika kwa onyesho tu' },
        ],
      },
      {
        heading: 'In-memory popup state',
        headingSw: 'Hali ya dirisha kwenye kumbukumbu',
        body:
          'The question popup tracks whether it has appeared only while the page is open. Closing it or reloading the page starts a new page view.',
        bodySw:
          'Dirisha la swali hufuatilia kama limetokea tu wakati ukurasa uko wazi. Kulifunga au kupakia ukurasa upya kunaanza mtazamo mpya.',
        bullets: [
          { en: 'No popup storage in the browser', sw: 'Hakuna hifadhi ya dirisha kwenye kivinjari' },
          { en: 'Shown once per page view', sw: 'Linaonekana mara moja kwa kila mtazamo' },
          { en: 'Reload makes it eligible again', sw: 'Kupakia upya kunalifanya liweze kuonekana tena' },
        ],
      },
      {
        heading: 'External resources',
        headingSw: 'Rasilimali za nje',
        body:
          'The site loads Google Fonts. Your browser requests those resources from Google domains when pages load.',
        bodySw:
          'Tovuti hupakia Google Fonts. Kivinjari chako kinaomba rasilimali hizo kutoka kwa vikoa vya Google kurasa zinapopakia.',
        bullets: [
          { en: 'Fonts loaded from Google domains', sw: 'Fonti hupakiwa kutoka kwa vikoa vya Google' },
          { en: 'Requested by your browser', sw: 'Huombwa na kivinjari chako' },
          { en: 'No analytics cookies are described here', sw: 'Hakuna vidakuzi vya uchambuzi vinavyoelezwa hapa' },
        ],
      },
      {
        heading: 'Managing storage',
        headingSw: 'Kudhibiti hifadhi',
        body:
          'Browser settings can clear local and session storage. Clearing stored language choice may reset the site to English.',
        bodySw:
          'Mipangilio ya kivinjari inaweza kufuta hifadhi ya ndani na ya kikao. Kufuta chaguo la lugha kunaweza kurudisha tovuti kwa Kiingereza.',
        bullets: [
          { en: 'Clear storage in browser settings', sw: 'Futa hifadhi kwenye mipangilio ya kivinjari' },
          { en: 'Language may reset to English', sw: 'Lugha inaweza kurudi kwa Kiingereza' },
          { en: 'Ask questions on WhatsApp', sw: 'Uliza maswali kwa WhatsApp' },
        ],
      },
    ],
    cards: [
      {
        title: 'Privacy',
        titleSw: 'Faragha',
        body: 'Read the full privacy summary.',
        bodySw: 'Soma muhtasari kamili wa faragha.',
        href: '/legal/privacy',
      },
      {
        title: 'Contact',
        titleSw: 'Mawasiliano',
        body: 'Ask about storage on WhatsApp.',
        bodySw: 'Uliza kuhusu hifadhi kwa WhatsApp.',
        href: 'https://wa.me/255616524726',
      },
      {
        title: 'Home',
        titleSw: 'Mwanzo',
        body: 'Return to the main website.',
        bodySw: 'Rudi kwenye tovuti kuu.',
        href: '/',
      },
    ],
  },
];

export const aboutPage: InfoPage = {
  slug: 'about',
  eyebrow: 'Company · About',
  eyebrowSw: 'Kampuni · Kuhusu',
  title: 'A focused platform for community pledges and SMS',
  titleSw: 'Jukwaa lililolenga ahadi za jamii na SMS',
  intro:
    'The PesaJamaa Play Store listing describes a unified digital platform for transparent community finance. The verified product areas are a web portal for pledges, SMS tools, users and collection reports, plus a companion Android app.',
  introSw:
    'Orodha ya PesaJamaa kwenye Play Store inaeleza jukwaa lililounganishwa la fedha za jamii zenye uwazi. Maeneo yaliyothibitishwa ya bidhaa ni portal ya wavuti kwa ahadi, zana za SMS, watumiaji na ripoti za ukusanyaji, pamoja na programu ya Android inayosaidia.',
  sections: [
    {
      heading: 'What we can verify',
      headingSw: 'Tunachoweza kuthibitisha',
      body:
        'The web portal includes Dashboard, Pledges, Live Pledging, SMS Logs, Scheduled SMS, Sender IDs, SMS Info Checks, SMS Assignment, SMS Purchases, SMS Subscriptions, Users, Collection Reports, Pledge Groups, Preferences and Import.',
      bodySw:
        'Portal ya wavuti inajumuisha Dashboard, Pledges, Live Pledging, Kumbukumbu za SMS, SMS zilizopangwa, Vitambulisho vya mtumaji, Ukaguzi wa taarifa za SMS, Ugawaji wa SMS, Ununuzi wa SMS, Usajili wa SMS, Watumiaji, Ripoti za Ukusanyaji, Pledge Groups, Mapendeleo na Kuingiza data.',
      bullets: [
        { en: 'Pledge records and pledge groups', sw: 'Kumbukumbu za ahadi na vikundi vya ahadi' },
        { en: 'SMS tools and SMS records', sw: 'Zana za SMS na kumbukumbu za SMS' },
        { en: 'Users and Collection Reports', sw: 'Watumiaji na Ripoti za Ukusanyaji' },
      ],
    },
    {
      heading: 'How we describe the work',
      headingSw: 'Jinsi tunavyoeleza kazi',
      body:
        'PesaJamaa supports financial management, advisory and inclusion goals through records and communication tools. We keep claims tied to what the portal and app listing actually show.',
      bodySw:
        'PesaJamaa inasaidia malengo ya usimamizi wa kifedha, ushauri na ujumuishwaji kwa kutumia kumbukumbu na zana za mawasiliano. Tunadumisha madai yanayolingana na kile portal na orodha ya programu vinavyoonyesha.',
      bullets: [
        { en: 'Precise product language', sw: 'Lugha sahihi ya bidhaa' },
        { en: 'Records that can be checked', sw: 'Kumbukumbu zinazoweza kukaguliwa' },
        { en: 'Support on WhatsApp', sw: 'Usaidizi kwa WhatsApp' },
      ],
    },
    {
      heading: 'Companion app',
      headingSw: 'Programu inayosaidia',
      body:
        'The Google Play listing for com.brickmas.pesajamaa is categorised as Lifestyle and was updated Apr 19, 2026. The listing also declares "No data collected" and "No data shared with third parties."',
      bodySw:
        'Orodha ya Google Play ya com.brickmas.pesajamaa iko katika kitengo cha Lifestyle na ilisasishwa Apr 19, 2026. Orodha hiyo pia inatangaza "Hakuna data inayokusanywa" na "Hakuna data inayoshirikiwa na wahusika wengine."',
      bullets: [
        { en: 'Companion Android app', sw: 'Programu ya Android inayosaidia' },
        { en: 'Play Store listing', sw: 'Orodha ya Play Store' },
        { en: 'Check the live listing', sw: 'Kagua orodha ya sasa' },
      ],
    },
  ],
  cards: [
    {
      title: 'Talk to us',
      titleSw: 'Zungumza nasi',
      body: 'Message the team on WhatsApp in English or Kiswahili.',
      bodySw: 'Tuma ujumbe kwa timu kwa WhatsApp kwa Kiingereza au Kiswahili.',
      href: 'https://wa.me/255616524726',
    },
    {
      title: 'Web portal',
      titleSw: 'Portal ya wavuti',
      body: 'Review the verified portal areas.',
      bodySw: 'Kagua maeneo yaliyothibitishwa ya portal.',
      href: '/tools/web-portal',
    },
    {
      title: 'How it works',
      titleSw: 'Inafanya kazi vipi',
      body: 'See the verified workflow step by step.',
      bodySw: 'Ona mtiririko uliothibitishwa hatua kwa hatua.',
      href: '/how-it-works',
    },
  ],
};

export const careersPage: InfoPage = {
  slug: 'careers',
  eyebrow: 'Company · Careers',
  eyebrowSw: 'Kampuni · Kazi',
  title: 'Working with PesaJamaa',
  titleSw: 'Kufanya kazi na PesaJamaa',
  intro:
    'This page does not advertise current vacancies. It explains how to introduce yourself and which verified product areas the team works on.',
  introSw:
    'Ukurasa huu hautangazi nafasi za kazi zilizopo. Unaeleza jinsi ya kujitambulisha na maeneo yaliyothibitishwa ya bidhaa ambayo timu inayafanyia kazi.',
  sections: [
    {
      heading: 'Product areas',
      headingSw: 'Maeneo ya bidhaa',
      body:
        'The verified work covers the web portal, pledge records, SMS tools, users and the companion Android app listing.',
      bodySw:
        'Kazi iliyothibitishwa inahusu portal ya wavuti, kumbukumbu za ahadi, zana za SMS, watumiaji na orodha ya programu ya Android inayosaidia.',
      bullets: [
        { en: 'Pledges and Pledge Groups', sw: 'Ahadi na Pledge Groups' },
        { en: 'Scheduled SMS and SMS Logs', sw: 'SMS zilizopangwa na Kumbukumbu za SMS' },
        { en: 'Users and Collection Reports', sw: 'Watumiaji na Ripoti za Ukusanyaji' },
      ],
    },
    {
      heading: 'Introduce yourself',
      headingSw: 'Jitambulishe',
      body:
        'If you would like to be considered for future work, send a short introduction on WhatsApp. Include the product area you are interested in.',
      bodySw:
        'Ikiwa ungependa kuzingatiwa kwa kazi ya baadaye, tuma utangulizi mfupi kwa WhatsApp. Jumuisha eneo la bidhaa unalolipenda.',
      bullets: [
        { en: 'WhatsApp support', sw: 'Usaidizi wa WhatsApp' },
        { en: 'Short introduction and relevant experience', sw: 'Utangulizi mfupi na uzoefu unaofaa' },
        { en: 'Links to public work, if you have them', sw: 'Viungo vya kazi za umma, ukivyo navyo' },
      ],
    },
    {
      heading: 'What we do not claim here',
      headingSw: 'Tunachokidai hapa',
      body:
        'We do not list open roles, salary bands or benefits on this page. Ask the team directly before making plans.',
      bodySw:
        'Hatujiungi nafasi wazi, viwango vya mishahara au faida kwenye ukurasa huu. Uliza timu moja kwa moja kabla ya kupanga.',
      bullets: [
        { en: 'No open-role list', sw: 'Hakuna orodha ya nafasi wazi' },
        { en: 'No compensation claims', sw: 'Hakuna madai ya mishahara' },
        { en: 'Questions through WhatsApp', sw: 'Maswali kupitia WhatsApp' },
      ],
    },
  ],
  cards: [
    {
      title: 'Message the team',
      titleSw: 'Tuma ujumbe kwa timu',
      body: 'Start with a short introduction on WhatsApp.',
      bodySw: 'Anza kwa utangulizi mfupi kwa WhatsApp.',
      href: 'https://wa.me/255616524726',
    },
    {
      title: 'Learn the product',
      titleSw: 'Jifunze bidhaa',
      body: 'Read the verified portal areas before you write.',
      bodySw: 'Soma maeneo yaliyothibitishwa ya portal kabla ya kuandika.',
      href: '/tools/web-portal',
    },
    {
      title: 'Partners',
      titleSw: 'Washirika',
      body: 'See how partnership conversations start.',
      bodySw: 'Ona jinsi mazungumzo ya ushirikiano yanavyoanza.',
      href: '/partners',
    },
  ],
};

export const contactPage: InfoPage = {
  slug: 'contact',
  eyebrow: 'Company · Contact',
  eyebrowSw: 'Kampuni · Mawasiliano',
  title: 'Contact PesaJamaa',
  titleSw: 'Wasiliana na PesaJamaa',
  intro:
    'Support is available on WhatsApp in English and Kiswahili. Use one number for questions about the portal, the companion app or this website.',
  introSw:
    'Usaidizi unapatikana kwa WhatsApp kwa Kiingereza na Kiswahili. Tumia namba moja kwa maswali kuhusu portal, programu inayosaidia au tovuti hii.',
  sections: [
    {
      heading: 'WhatsApp support',
      headingSw: 'Usaidizi wa WhatsApp',
      body:
        'Open the WhatsApp link below and include the portal area with a short description of your question.',
      bodySw:
        'Fungua kiungo cha WhatsApp hapa chini na ujumishe eneo la portal pamoja na maelezo mafupi ya swali lako.',
      bullets: [
        { en: 'WhatsApp support', sw: 'Usaidizi wa WhatsApp' },
        { en: 'https://wa.me/255616524726', sw: 'https://wa.me/255616524726' },
        { en: 'English and Kiswahili', sw: 'Kiingereza na Kiswahili' },
      ],
    },
    {
      heading: 'Before you message',
      headingSw: 'Kabla ya kutuma ujumbe',
      body:
        'Note the portal area, the record name and what you expected to see. Do not send passwords or private account details.',
      bodySw:
        'Andika eneo la portal, jina la kumbukumbu na kile ulichotarajia kuona. Usitume siri za kuingia au maelezo binafsi ya akaunti.',
      bullets: [
        { en: 'Portal area and record name', sw: 'Eneo la portal na jina la kumbukumbu' },
        { en: 'Short description of the issue', sw: 'Maelezo mafupi ya tatizo' },
        { en: 'No passwords in chat', sw: 'Hakuna siri za kuingia kwenye gumzo' },
      ],
    },
    {
      heading: 'Self-service pages',
      headingSw: 'Kurasa za kujihudumia',
      body:
        'The help centre and guides describe the verified portal areas and SMS tools before you contact support.',
      bodySw:
        'Kituo cha usaidizi na miongozo vinajulisha maeneo yaliyothibitishwa ya portal na zana za SMS kabla ya kuwasiliana na usaidizi.',
      bullets: [
        { en: 'Help centre', sw: 'Kituo cha usaidizi' },
        { en: 'Guides', sw: 'Miongozo' },
        { en: 'Web portal overview', sw: 'Muhtasari wa portal ya wavuti' },
      ],
    },
  ],
  cards: [
    {
      title: 'Chat on WhatsApp',
      titleSw: 'Ongea kwa WhatsApp',
      body: 'Open https://wa.me/255616524726.',
      bodySw: 'Fungua https://wa.me/255616524726.',
      href: 'https://wa.me/255616524726',
    },
    {
      title: 'Help centre',
      titleSw: 'Kituo cha usaidizi',
      body: 'Find the portal area you need to check.',
      bodySw: 'Pata eneo la portal unalohitaji kukagua.',
      href: '/help-center',
    },
    {
      title: 'Partnership enquiries',
      titleSw: 'Maswali ya ushirikiano',
      body: 'Use the same WhatsApp number for partnership conversations.',
      bodySw: 'Tumia namba hiyo hiyo ya WhatsApp kwa mazungumzo ya ushirikiano.',
      href: 'https://wa.me/255616524726',
    },
  ],
};

export const partnersPage: InfoPage = {
  slug: 'partners',
  eyebrow: 'Company · Partners',
  eyebrowSw: 'Kampuni · Washirika',
  title: 'Partnership conversations',
  titleSw: 'Mazungumzo ya ushirikiano',
  intro:
    'Partnership topics can cover SMS communication, group onboarding and use of the portal. Start the conversation on WhatsApp.',
  introSw:
    'Mada za ushirikiano zinaweza kuhusu mawasiliano ya SMS, uanzishaji wa vikundi na matumizi ya portal. Anzisha mazungumzo kwa WhatsApp.',
  sections: [
    {
      heading: 'Areas to discuss',
      headingSw: 'Maeneo ya kujadili',
      body:
        'Bring a clear proposal for pledge workflows, SMS coordination or portal training and we will discuss what fits the verified product.',
      bodySw:
        'Lete pendekezo wazi kuhusu mtiririko wa ahadi, uratanishi wa SMS au mafunzo ya portal, na tujadili linalolingana na bidhaa iliyothibitishwa.',
      bullets: [
        { en: 'Pledge and donor record workflows', sw: 'Mtiririko wa kumbukumbu za ahadi na wafadhili' },
        { en: 'Scheduled SMS and Sender IDs', sw: 'SMS zilizopangwa na Vitambulisho vya mtumaji' },
        { en: 'Portal onboarding and training', sw: 'Uanzishaji na mafunzo ya portal' },
      ],
    },
    {
      heading: 'Scope we describe',
      headingSw: 'Wigo unaoelezwa',
      body:
        'The product description here is limited to verified portal areas and the companion Android app listing. Ask the team about anything outside that scope.',
      bodySw:
        'Maelezo ya bidhaa hapa yanahusu maeneo yaliyothibitishwa ya portal na orodha ya programu ya Android inayosaidia. Uliza timu kuhusu chochote nje ya wigo huo.',
      bullets: [
        { en: 'Verified portal areas', sw: 'Maeneo yaliyothibitishwa ya portal' },
        { en: 'Google Play listing', sw: 'Orodha ya Google Play' },
        { en: 'No unverified feature claims', sw: 'Hakuna madai ya vipengele visivyothibitishwa' },
      ],
    },
    {
      heading: 'Get in touch',
      headingSw: 'Wasiliana nasi',
      body:
        'Send a short WhatsApp message with your organisation, the proposed area and what you would like to explore.',
      bodySw:
        'Tuma ujumbe mfupi kwa WhatsApp ukitaja taasisi yako, eneo unalopendekeza na kile ungependa kuchunguza.',
      bullets: [
        { en: 'WhatsApp support', sw: 'Usaidizi wa WhatsApp' },
        { en: 'English or Kiswahili', sw: 'Kiingereza au Kiswahili' },
        { en: 'No email address is listed', sw: 'Hakuna anwani ya barua pepe iliyoorodheshwa' },
      ],
    },
  ],
  cards: [
    {
      title: 'Start a conversation',
      titleSw: 'Anzisha mazungumzo',
      body: 'Message the team on WhatsApp.',
      bodySw: 'Tuma ujumbe kwa timu kwa WhatsApp.',
      href: 'https://wa.me/255616524726',
    },
    {
      title: 'Review the tools',
      titleSw: 'Kagua zana',
      body: 'See the verified portal and SMS areas.',
      bodySw: 'Ona maeneo yaliyothibitishwa ya portal na SMS.',
      href: '/tools/web-portal',
    },
    {
      title: 'How it works',
      titleSw: 'Inafanya kazi vipi',
      body: 'Read the verified workflow overview.',
      bodySw: 'Soma muhtasari wa mtiririko uliothibitishwa.',
      href: '/how-it-works',
    },
  ],
};

export const howItWorksPage: InfoPage = {
  slug: 'how-it-works',
  eyebrow: 'Resources · How it works',
  eyebrowSw: 'Rasilimali · Inafanya kazi vipi',
  title: 'How the verified workflow fits together',
  titleSw: 'Jinsi mtiririko uliothibitishwa unavyoungana',
  intro:
    'PesaJamaa’s web portal includes pledge records, SMS tools, users and collection reports. This page walks through those verified areas only.',
  introSw:
    'Portal ya wavuti ya PesaJamaa inajumuisha kumbukumbu za ahadi, zana za SMS, watumiaji na ripoti za ukusanyaji. Ukurasa huu unaeleza maeneo hayo yaliyothibitishwa tu.',
  sections: [
    {
      heading: '1. Start with pledge records',
      headingSw: '1. Anza na kumbukumbu za ahadi',
      body:
        'Use Pledges, Pledge Groups, pledge donors and pledge donations to record what an appeal refers to and who is connected to it.',
        bodySw:
          'Tumia Pledges, Pledge Groups, wafadhili wa ahadi na michango ya ahadi kurekodi kile kampeni inahusu na nani amehusiana nayo.',
      bullets: [
        { en: 'Create a pledge record', sw: 'Tengeneza kumbukumbu ya ahadi' },
        { en: 'Place it in a Pledge Group', sw: 'Iweke kwenye Pledge Group' },
        { en: 'Add donor and donation context', sw: 'Ongeza muktadha wa mfadhili na mchango' },
      ],
    },
    {
      heading: '2. Coordinate SMS',
      headingSw: '2. Ratibu SMS',
      body:
        'Scheduled SMS, Sender IDs, SMS Assignment and SMS Logs are the verified areas for planning and reviewing messages.',
        bodySw:
          'SMS zilizopangwa, Vitambulisho vya mtumaji, SMS Assignment na Kumbukumbu za SMS ni maeneo yaliyothibitishwa ya kupanga na kukagua ujumbe.',
      bullets: [
        { en: 'Plan a scheduled message', sw: 'Panga ujumbe utakaotumwa' },
        { en: 'Check the Sender ID area', sw: 'Angalia eneo la Kitambulisho cha mtumaji' },
        { en: 'Review the SMS Log', sw: 'Kagua Kumbukumbu ya SMS' },
      ],
    },
    {
      heading: '3. Review collection reports',
      headingSw: '3. Kagua ripoti za ukusanyaji',
      body:
        'Collection Reports provide a portal view of recorded information. Users includes the Admin and Super Admin roles observed in the product.',
        bodySw:
          'Ripoti za Ukusanyaji hutoa mtazamo wa portal wa taarifa zilizorekodiwa. Watumiaji wana majukumu ya Admin na Super Admin yaliyoonekana kwenye bidhaa.',
      bullets: [
        { en: 'Open Collection Reports', sw: 'Fungua Ripoti za Ukusanyaji' },
        { en: 'Check figures against records', sw: 'Angalia namba dhidi ya kumbukumbu' },
        { en: 'Confirm the roles in Users', sw: 'Thibitisha majukumu kwenye Watumiaji' },
      ],
    },
  ],
  cards: [
    {
      title: 'Web portal',
      titleSw: 'Portal ya wavuti',
      body: 'See the full list of verified portal areas.',
      bodySw: 'Ona orodha kamili ya maeneo yaliyothibitishwa ya portal.',
      href: '/tools/web-portal',
    },
    {
      title: 'SMS tools',
      titleSw: 'Zana za SMS',
      body: 'Review the SMS areas and their records.',
      bodySw: 'Kagua maeneo ya SMS na kumbukumbu zake.',
      href: '/tools/sms-tools',
    },
    {
      title: 'Contact support',
      titleSw: 'Wasiliana na usaidizi',
      body: 'Ask the team on WhatsApp.',
      bodySw: 'Uliza timu kwa WhatsApp.',
      href: 'https://wa.me/255616524726',
    },
  ],
};

export const helpCenterPage: InfoPage = {
  slug: 'help-center',
  eyebrow: 'Resources · Help Center',
  eyebrowSw: 'Rasilimali · Kituo cha Usaidizi',
  title: 'Help centre',
  titleSw: 'Kituo cha usaidizi',
  intro:
    'Find where the verified portal areas are and what to check before contacting support on WhatsApp.',
  introSw:
    'Pata mahali maeneo yaliyothibitishwa ya portal yalipo na kile cha kukagua kabla ya kuwasiliana na usaidizi kwa WhatsApp.',
  sections: [
    {
      heading: 'Pledge questions',
      headingSw: 'Maswali ya ahadi',
      body:
        'Check Pledges, Live Pledging and Pledge Groups first. Then look at pledge donor and pledge donation records for context.',
      bodySw:
        'Angalia Pledges, Live Pledging na Pledge Groups kwanza. Kisha tazama kumbukumbu za wafadhili na michango ya ahadi kwa muktadha.',
      bullets: [
        { en: 'Pledges', sw: 'Ahadi' },
        { en: 'Live Pledging', sw: 'Utoaji wa ahadi wa moja kwa moja' },
        { en: 'Pledge Groups', sw: 'Vikundi vya ahadi' },
      ],
    },
    {
      heading: 'SMS questions',
      headingSw: 'Maswali ya SMS',
      body:
        'For messages, check SMS Logs, Scheduled SMS, Sender IDs, SMS Info Checks, SMS Assignment, SMS Purchases and SMS Subscriptions.',
      bodySw:
        'Kwa ujumbe, angalia Kumbukumbu za SMS, SMS zilizopangwa, Vitambulisho vya mtumaji, Ukaguzi wa taarifa za SMS, Ugawaji wa SMS, Ununuzi wa SMS na Usajili wa SMS.',
      bullets: [
        { en: 'SMS Logs and Scheduled SMS', sw: 'Kumbukumbu za SMS na SMS zilizopangwa' },
        { en: 'Sender IDs and SMS Info Checks', sw: 'Vitambulisho vya mtumaji na Ukaguzi wa taarifa za SMS' },
        { en: 'SMS Purchases and SMS Subscriptions', sw: 'Ununuzi wa SMS na Usajili wa SMS' },
      ],
    },
    {
      heading: 'Account and data questions',
      headingSw: 'Maswali ya akaunti na data',
      body:
        'Users contains the roles observed in the portal. Import and Preferences are verified areas to check before asking for help.',
      bodySw:
        'Watumiaji wana majukumu yaliyoonekana kwenye portal. Kuingiza data na Mapendeleo ni maeneo yaliyothibitishwa ya kukagua kabla ya kuomba msaada.',
      bullets: [
        { en: 'Users: Admin and Super Admin', sw: 'Watumiaji: Admin na Super Admin' },
        { en: 'Import', sw: 'Kuingiza data' },
        { en: 'Preferences', sw: 'Mapendeleo' },
      ],
    },
    {
      heading: 'Contact support',
      headingSw: 'Wasiliana na usaidizi',
      body:
        'If the portal area does not answer your question, message PesaJamaa on WhatsApp with a short description.',
      bodySw:
        'Ikiwa eneo la portal halijibu swali lako, tuma ujumbe kwa PesaJamaa kupitia WhatsApp na maelezo mafupi.',
      bullets: [
        { en: 'WhatsApp support', sw: 'Usaidizi wa WhatsApp' },
        { en: 'English and Kiswahili', sw: 'Kiingereza na Kiswahili' },
        { en: 'Do not send passwords', sw: 'Usitume siri za kuingia' },
      ],
    },
  ],
  cards: [
    {
      title: 'Contact on WhatsApp',
      titleSw: 'Wasiliana kwa WhatsApp',
      body: 'Open https://wa.me/255616524726.',
      bodySw: 'Fungua https://wa.me/255616524726.',
      href: 'https://wa.me/255616524726',
    },
    {
      title: 'Guides',
      titleSw: 'Miongozo',
      body: 'Read short, verified workflow guides.',
      bodySw: 'Soma miongozo mifupi iliyothibitishwa.',
      href: '/guides',
    },
    {
      title: 'Web portal',
      titleSw: 'Portal ya wavuti',
      body: 'See the verified portal area list.',
      bodySw: 'Ona orodha ya maeneo yaliyothibitishwa ya portal.',
      href: '/tools/web-portal',
    },
  ],
};

export const guidesPage: InfoPage = {
  slug: 'guides',
  eyebrow: 'Resources · Guides',
  eyebrowSw: 'Rasilimali · Miongozo',
  title: 'Practical guides for verified workflows',
  titleSw: 'Miongozo ya vitendo kwa mtiririko uliothibitishwa',
  intro:
    'Short guides for recording pledges, coordinating SMS and reviewing collection reports in the PesaJamaa portal.',
  introSw:
    'Miongozo mifupi ya kurekodi ahadi, kuratibu SMS na kukagua ripoti za ukusanyaji kwenye portal ya PesaJamaa.',
  sections: [
    {
      heading: 'Guide: pledge records',
      headingSw: 'Mwongozo: kumbukumbu za ahadi',
      body:
        'Start in Pledges, place the record in a Pledge Group, and add donor and donation context before you review the appeal.',
      bodySw:
        'Anza kwenye Pledges, weka kumbukumbu kwenye Pledge Group, na ongeza maelezo ya mfadhili na mchango kabla ya kukagua kampeni.',
      bullets: [
        { en: 'Use Pledges for the main record', sw: 'Tumia Pledges kwa kumbukumbu kuu' },
        { en: 'Use Pledge Groups for the appeal', sw: 'Tumia Pledge Groups kwa kampeni' },
        { en: 'Check Collection Reports afterwards', sw: 'Kagua Ripoti za Ukusanyaji baadaye' },
      ],
    },
    {
      heading: 'Guide: SMS communication',
      headingSw: 'Mwongozo: mawasiliano ya SMS',
      body:
        'Plan a message in Scheduled SMS, confirm sender identification, and review it in SMS Logs after sending.',
      bodySw:
        'Panga ujumbe kwenye Scheduled SMS, thibitisha utambulisho wa mtumaji, na uukague kwenye Kumbukumbu za SMS baada ya kutuma.',
      bullets: [
        { en: 'Scheduled SMS for the plan', sw: 'SMS zilizopangwa kwa mpango' },
        { en: 'Sender IDs for identification', sw: 'Vitambulisho vya mtumaji kwa utambulisho' },
        { en: 'SMS Logs for review', sw: 'Kumbukumbu za SMS kwa ukaguzi' },
      ],
    },
    {
      heading: 'Guide: collection review',
      headingSw: 'Mwongozo: ukaguzi wa ukusanyaji',
      body:
        'Open Collection Reports, compare the figures with the related pledge and donation records, and use SMS only for follow-up.',
      bodySw:
        'Fungua Ripoti za Ukusanyaji, linganisha namba na kumbukumbu zinazohusiana za ahadi na michango, na tumia SMS kwa ufuatiliaji tu.',
      bullets: [
        { en: 'Collection Reports first', sw: 'Ripoti za Ukusanyaji kwanza' },
        { en: 'Pledge and donation records second', sw: 'Kumbukumbu za ahadi na michango pili' },
        { en: 'SMS follow-up when needed', sw: 'Ufuatiliaji kwa SMS inapohitajika' },
      ],
    },
  ],
  cards: [
    {
      title: 'Pledge records',
      titleSw: 'Kumbukumbu za ahadi',
      body: 'Open the Pledges feature page.',
      bodySw: 'Fungua ukurasa wa kipengele cha Ahadi.',
      href: '/features/pledges',
    },
    {
      title: 'SMS tools',
      titleSw: 'Zana za SMS',
      body: 'Open the SMS tools page.',
      bodySw: 'Fungua ukurasa wa zana za SMS.',
      href: '/tools/sms-tools',
    },
    {
      title: 'Collection Reports',
      titleSw: 'Ripoti za Ukusanyaji',
      body: 'Open the reports feature page.',
      bodySw: 'Fungua ukurasa wa kipengele cha ripoti.',
      href: '/features/reports',
    },
  ],
};

export const companyPages: InfoPage[] = [
  aboutPage,
  careersPage,
  contactPage,
  partnersPage,
  howItWorksPage,
  helpCenterPage,
  guidesPage,
];
