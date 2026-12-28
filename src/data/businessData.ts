export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  src?: string;
  alt: string;
  caption: string;
  isOwnerSlot?: boolean;
}

export interface VisitStep {
  number: string;
  title: string;
  description: string;
}

export const ASSETS = {
  hero: '/src/assets/images/hero_spa_sanctuary_1798484774896.jpg',
  relaxingMassage: '/src/assets/images/spa_relaxing_massage_1798484775250.jpg',
  classicTherapy: '/src/assets/images/spa_classic_therapy_1798484775951.jpg',
  couplesRitual: '/src/assets/images/spa_couples_ritual_1798484776368.jpg',
  facialCare: '/src/assets/images/spa_facial_care_1798484776476.jpg',
  bodyTreatment: '/src/assets/images/spa_body_treatment_1798484776915.jpg',
} as const;

export const BUSINESS_DATA = {
  name: 'Gero masažo namai',
  city: 'Marijampolė',
  address: 'Vytauto g. 27A, Marijampolė',
  phoneDisplay: '+370 673 75548',
  phoneHref: 'tel:+37067375548',
  smsHrefBase: 'sms:+37067375548',
  email: 'geromasazonamai@gmail.com',
  emailHref: 'mailto:geromasazonamai@gmail.com',
  hoursShort: 'I–V 9.00–18.00',
  hoursNote: 'Darbo laikas derinamas iš anksto su registracija (prieš viešinimą patvirtina savininkai).',
  websiteUrl: 'https://geromasazonamai.lt/',
  contactsUrl: 'https://geromasazonamai.lt/kontaktai/',
  pricingUrl: 'https://geromasazonamai.lt/kainorastis/',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Vytauto+g.+27A,+Marijampol%C4%97,+Lithuania',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Vytauto+g.+27A,+Marijampol%C4%97,+Lithuania',
  /**
   * Norėdami pakeisti demonstracinį ženklą tikru logotipu,
   * įrašykite paveikslėlio kelią (pvz., '/logo.png' arba '/src/assets/logo.svg').
   */
  logoUrl: null as string | null,
  ratingSubmission: {
    score: '4,9',
    outOf: '5',
    reviewsCount: 153,
    confirmed: false,
    note: 'Pateiktas įvertinimas (4,9 iš 5, 153 atsiliepimai). Prieš galutinį viešinimą patvirtinkite šaltinį ir aktualumą.',
  },
  isDemo: true,
  demoNotice:
    'Tai esamos svetainės atnaujinimo demonstracija. Nuotraukos yra iliustracinės, o kontaktus, paslaugas, kainas, darbo laiką, logotipą ir įvertinimo šaltinį prieš viešinimą turi patvirtinti salono savininkai.',
} as const;

export const NAV_ITEMS = [
  { label: 'Pradžia', href: '#pradzia' },
  { label: 'Paslaugos', href: '#paslaugos' },
  { label: 'SPA ritualai', href: '#spa-ritualai' },
  { label: 'Kainoraštis', href: '#kainorastis' },
  { label: 'Apie mus', href: '#apie-mus' },
  { label: 'Dovanų kuponai', href: '#dovanu-kuponai' },
  { label: 'Kontaktai', href: '#kontaktai' },
] as const;

export const VISIT_STEPS: VisitStep[] = [
  {
    number: '01',
    title: 'Pasirinkite paslaugą',
    description:
      'Peržiūrėkite kategorijas arba išbandykite ritualo vizualizaciją, kad lengviau apsispręstumėte dėl pageidaujamos krypties.',
  },
  {
    number: '02',
    title: 'Suderinkite laiką',
    description:
      'Pateikite užklausą el. paštu, SMS žinute arba paskambinkite – salonas patvirtins tikslų laisvą vizito laiką.',
  },
  {
    number: '03',
    title: 'Atvykite pailsėti',
    description:
      'Skirkite ramų laiką sau jaukioje aplinkoje Marijampolėje. Prieš procedūrą aptarsite jos tinkamumą su specialistu.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: ASSETS.hero,
    alt: 'Iliustracinis ramios SPA poilsio zonos vaizdas su lino užuolaidomis, travertino stalu ir eukalipto šakele',
    caption: 'Iliustracinė vizualizacija – rami laukimo erdvės nuotaika',
  },
  {
    id: 'gal-2',
    src: ASSETS.relaxingMassage,
    alt: 'Iliustracinis vaizdas su šiltais bazalto akmenimis ant lino audinio ir keraminiu aliejaus indu',
    caption: 'Iliustracinė vizualizacija – natūralūs akmenys ir aromatinis aliejus',
  },
  {
    id: 'gal-3',
    src: ASSETS.couplesRitual,
    alt: 'Iliustracinis dviejų masažo stalų kambario vaizdas su šilta žvakių šviesa ir arbatos puodeliais',
    caption: 'Iliustracinė vizualizacija – procedūrų erdvė dviem',
  },
  {
    id: 'gal-4',
    src: ASSETS.facialCare,
    alt: 'Iliustracinis veido priežiūros ritualo vaizdas su žalsvu gua sha akmeniu, serumu ir lino rankšluosčiu',
    caption: 'Iliustracinė vizualizacija – veido masažo ir priežiūros detalės',
  },
  {
    id: 'gal-5',
    src: ASSETS.bodyTreatment,
    alt: 'Iliustracinis kūno priežiūros priemonių vaizdas su mineraliniu šveitikliu, šepečiu ir lino rankšluosčiu',
    caption: 'Iliustracinė vizualizacija – kūno priežiūros priemonės',
  },
  {
    id: 'gal-owner-slot',
    alt: 'Vieta tikrai salono patalpų nuotraukai',
    caption: 'Vieta savininkų pateiktoms tikroms salono nuotraukoms (Vytauto g. 27A)',
    isOwnerSlot: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-booking',
    question: 'Kaip užsiregistruoti vizitui?',
    answer:
      'Užpildykite registracijos užklausos formą svetainėje ir išsiųskite paruoštą laišką el. paštu geromasazonamai@gmail.com arba SMS žinutę numeriu +370 673 75548. Taip pat galite tiesiogiai paskambinti darbo metu (I–V 9.00–18.00). Vizito laikas galioja tik gavus salono patvirtinimą.',
  },
  {
    id: 'faq-choose',
    question: 'Kaip pasirinkti tinkamiausią masažą ar procedūrą?',
    answer:
      'Jei norite ramaus poilsio, peržiūrėkite atpalaiduojančius masažus arba SPA ritualus. Ieškantiems labiau tradicinio kūno masažo gali tikti klasikiniai masažai. Galutinį procedūros pasirinkimą ir jos tinkamumą visada patogiai aptarsite su specialistu registracijos metu arba prieš vizitą.',
  },
  {
    id: 'faq-duration',
    question: 'Kiek gali trukti vizitas?',
    answer:
      'Procedūrų trukmė priklauso nuo pasirinktos paslaugos ir programos. Kol galutinis paslaugų katalogas ir trukmės nėra patvirtinti savininkų, tikslią trukmę bei kainą suderinsite registracijos metu.',
  },
  {
    id: 'faq-couples',
    question: 'Ar galima atvykti dviese?',
    answer:
      'Taip, paslaugų kataloge numatyta kategorija „Masažai dviem“. Registruojantis pažymėkite šią kategoriją ir nurodykite, kad norėtumėte vizito dviem – salonas patikslins galimus laikus ir programas.',
  },
  {
    id: 'faq-voucher',
    question: 'Kaip teirautis dėl dovanų kupono?',
    answer:
      'Skiltyje „Dovanų kuponai“ pasirinkite norimą paslaugos kategoriją arba pageidaujamą sumą ir paspauskite „Teirautis dėl kupono“. Sistema paruoš užklausos tekstą el. paštui arba SMS – dėl kupono paruošimo, atsiėmimo ir atsiskaitymo susitarsite tiesiogiai su salonu.',
  },
  {
    id: 'faq-suitability',
    question: 'Ką svarbu žinoti apie procedūros tinkamumą ir kontraindikacijas?',
    answer:
      'Prieš kiekvieną masažą ar grožio procedūrą rekomenduojama aptarti jos tinkamumą ir galimas kontraindikacijas tiesiogiai su specialistu. Svetainėje nerenkama jokia sveikatos istorija ir neteikiamos medicininės rekomendacijos.',
  },
];
