import { ASSETS } from './businessData';

export type RitualThemeId = 'poilsis' | 'veidas' | 'dviem';

export type ServiceGroupFilter = 'visos' | 'masazai' | 'spa' | 'grozis';

export interface ServiceCategory {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  highlights: string[];
  image?: string;
  imageAlt: string;
  filterGroup: Exclude<ServiceGroupFilter, 'visos'>;
  ritualThemes: RitualThemeId[];
  /**
   * Užpildyti tik savininkams patvirtinus kainoraštį.
   * Kol confirmed === false, sąsajoje rodoma „Kaina ir trukmė derinama registracijos metu“.
   */
  priceText?: string;
  durationText?: string;
  confirmed: boolean;
  isIllustrativeVisual?: boolean;
}

export interface SpaRitualProgram {
  id: string;
  title: string;
  subtitle: string;
  includedProcedures: string[];
  durationText?: string;
  priceText?: string;
  confirmed: boolean;
  image: string;
  imageAlt: string;
  bookingServiceLabel: string;
}

export interface RitualThemeConfig {
  id: RitualThemeId;
  label: string;
  subtitle: string;
  description: string;
  matchingServiceIds: string[];
}

export const UNCONFIRMED_PRICE_LABEL = 'Kaina ir trukmė derinama registracijos metu';

export const SERVICE_FILTER_OPTIONS: { id: ServiceGroupFilter; label: string }[] = [
  { id: 'visos', label: 'Visos kategorijos' },
  { id: 'masazai', label: 'Masažai' },
  { id: 'spa', label: 'SPA ir dviem' },
  { id: 'grozis', label: 'Veidas, kūnas ir lazeris' },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'atpalaiduojantys-masazai',
    title: 'Atpalaiduojantys masažai',
    shortDescription:
      'Švelnūs, lėti masažo judesiai ramioje aplinkoje, skirti poilsiui ir laiko sau skyrimui.',
    detailedDescription:
      'Atpalaiduojančių masažų kategorija skirta lankytojams, ieškantiems ramaus tempo, šiltos atmosferos ir švelnaus prisilietimo. Pasirinkimą ir intensyvumą aptarsite su specialistu prieš procedūrą.',
    highlights: [
      'Lėtas ir tolygus ritualo tempas',
      'Jauki, rami procedūrų aplinka',
      'Galimybė derinti pageidaujamą trukmę',
    ],
    image: ASSETS.relaxingMassage,
    imageAlt: 'Iliustracinė nuotrauka: šilti bazalto akmenys ant lino ir aromatinis aliejus',
    filterGroup: 'masazai',
    ritualThemes: ['poilsis'],
    confirmed: false,
  },
  {
    id: 'klasikiniai-ir-sveikatinantys-masazai',
    title: 'Klasikiniai ir sveikatinantys masažai',
    shortDescription:
      'Tradicinės masažo technikos nugarai, pečių juostai ar visam kūnui pagal jūsų poreikius.',
    detailedDescription:
      'Klasikiniai masažai apima tradicinius kūno masažo būdus. Procedūros intensyvumas ir apimtis parenkami individualiai, o tinkamumą bei galimas kontraindikacijas rekomenduojama aptarti su specialistu.',
    highlights: [
      'Pasirinkimas visam kūnui arba atskiroms zonoms',
      'Individuojamas spaudimo intensyvumas',
      'Procedūros tinkamumas aptariamas su specialistu',
    ],
    image: ASSETS.classicTherapy,
    imageAlt: 'Iliustracinė nuotrauka: šviesi masažo erdvė su lino užtiesalu ir aliejaus buteliuku',
    filterGroup: 'masazai',
    ritualThemes: ['poilsis'],
    confirmed: false,
  },
  {
    id: 'masazai-dviem',
    title: 'Masažai dviem',
    shortDescription:
      'Bendras poilsio laikas dviem vienoje jaukioje erdvėje – porai, draugams ar artimiesiems.',
    detailedDescription:
      'Masažas dviem – tai galimybė pasimėgauti ramia atmosfera kartu su artimu žmogumi. Dėl konkrečių programų sudėties, galimų datų ir kainos susisiekite su salonu.',
    highlights: [
      'Dvi vienu metu atliekamos procedūros',
      'Tinka ypatingoms progoms ir dovanoms',
      'Derinama išankstinės registracijos metu',
    ],
    image: ASSETS.couplesRitual,
    imageAlt: 'Iliustracinė nuotrauka: du greta stovintys masažo stalai žvakių šviesoje',
    filterGroup: 'spa',
    ritualThemes: ['dviem'],
    confirmed: false,
  },
  {
    id: 'spa-ritualai',
    title: 'SPA ritualai',
    shortDescription:
      'Ilgesni kompleksiniai poilsio ritualai, jungiantys kelias tarpusavyje derančias procedūras.',
    detailedDescription:
      'SPA ritualai sukurti tiems, kurie nori ilgesnio ir vientiso poilsio be skubėjimo. Tikslių programų sąrašą, įeinančias procedūras, trukmę ir kainas patvirtins salono savininkai.',
    highlights: [
      'Kelių procedūrų derinys vieno vizito metu',
      'Tinka dovanų kuponui ar poilsio dienai',
      'Programos detalės derinamos registracijos metu',
    ],
    image: ASSETS.hero,
    imageAlt: 'Iliustracinė nuotrauka: šilta SPA erdvė su natūraliu linu ir akmens konsole',
    filterGroup: 'spa',
    ritualThemes: ['poilsis', 'dviem'],
    confirmed: false,
  },
  {
    id: 'veido-masazai-ir-proceduros',
    title: 'Veido masažai ir procedūros',
    shortDescription:
      'Švelni veido odos priežiūra ir atpalaiduojantis veido, kaklo bei dekoltė zonos masažas.',
    detailedDescription:
      'Veido masažų ir procedūrų kategorijoje pateikiamos estetinės priežiūros paslaugos. Konkrečias priemones ir eigą specialistas aptaria atsižvelgdamas į jūsų odos poreikius ir pojūčius.',
    highlights: [
      'Individualus požiūris į odos priežiūros eigą',
      'Rami atmosfera veido ir pečių zonos poilsiui',
      'Tinkamumas aptariamas prieš procedūrą',
    ],
    image: ASSETS.facialCare,
    imageAlt: 'Iliustracinė nuotrauka: žalsvas gua sha akmuo, serumo buteliukas ir lino rankšluostis',
    filterGroup: 'grozis',
    ritualThemes: ['veidas'],
    confirmed: false,
  },
  {
    id: 'kuno-prieziuros-proceduros',
    title: 'Kūno priežiūros procedūros',
    shortDescription:
      'Švelnios odos priežiūros, šveitimo ir įvyniojimo procedūros maloniam komforto pojūčiui.',
    detailedDescription:
      'Kūno priežiūros procedūros gali būti pasirenkamos atskirai arba derinamos su atpalaiduojančiu masažu. Priemonių sudėtis ir trukmė patikslinama prieš vizitą.',
    highlights: [
      'Kūno šveitimo ir drėkinimo kryptys',
      'Galimybė derinti su masažu',
      'Informacija apie priemones teikiama vietoje',
    ],
    image: ASSETS.bodyTreatment,
    imageAlt: 'Iliustracinė nuotrauka: mineralinis kūno šveitiklis keramikiniame inde ir natūralus šepetys',
    filterGroup: 'grozis',
    ritualThemes: ['poilsis', 'veidas'],
    confirmed: false,
  },
  {
    id: 'lazerine-epiliacija',
    title: 'Lazerinė epiliacija',
    shortDescription:
      'Estetinė plaukelių šalinimo paslauga pasirinktoms kūno zonoms su išankstine konsultacija.',
    detailedDescription:
      'Prieš planuojant lazerinės epiliacijos vizitą rekomenduojama susisiekti su specialistu dėl pasirinktų zonų, pasiruošimo eigos ir galimų kontraindikacijų. Kainos ir procedūrų skaičius derinami individualiai.',
    highlights: [
      'Pasirenkamos atskiros arba kelios zonos',
      'Išankstinis aptarimas su specialistu',
      'Kainoraštis ir laikai derinami tiesiogiai',
    ],
    imageAlt: 'Minimalistinė botaninė iliustracija lazerinės epiliacijos kategorijai',
    filterGroup: 'grozis',
    ritualThemes: ['veidas'],
    confirmed: false,
    isIllustrativeVisual: true,
  },
];

export const SPA_RITUAL_PROGRAMS: SpaRitualProgram[] = [
  {
    id: 'ritualas-ramus-poilsis',
    title: 'Poilsio ir ramybės programa',
    subtitle: 'Kategorijos pristatymas · detales patvirtina savininkai',
    includedProcedures: [
      'Kūno priežiūros arba šveitimo etapas (derinamas)',
      'Atpalaiduojantis kūno masažas',
      'Ramus poilsio laikas po procedūros',
    ],
    confirmed: false,
    image: ASSETS.relaxingMassage,
    imageAlt: 'Iliustracinė nuotrauka: bazalto akmenys ir aromatinis aliejus',
    bookingServiceLabel: 'SPA ritualai – Poilsio programa',
  },
  {
    id: 'ritualas-dviem',
    title: 'Laikas dviem',
    subtitle: 'Kategorijos pristatymas · detales patvirtina savininkai',
    includedProcedures: [
      'Vienu metu vykstantis masažas dviem',
      'Derinama ritualo eiga pagal pageidavimą',
      'Tinka dovanų kuponui ar progai',
    ],
    confirmed: false,
    image: ASSETS.couplesRitual,
    imageAlt: 'Iliustracinė nuotrauka: dviejų masažo stalų kambarys žvakių šviesoje',
    bookingServiceLabel: 'Masažai dviem – Bendras ritualas',
  },
  {
    id: 'ritualas-veido-gaiva',
    title: 'Veido ir kūno priežiūros derinys',
    subtitle: 'Kategorijos pristatymas · detales patvirtina savininkai',
    includedProcedures: [
      'Švelnus veido masažas ir priežiūra',
      'Pečių juostos arba pasirinktos kūno zonos masažas',
      'Individualus aptarimas su specialistu',
    ],
    confirmed: false,
    image: ASSETS.facialCare,
    imageAlt: 'Iliustracinė nuotrauka: veido priežiūros ritualas ant travertino akmens',
    bookingServiceLabel: 'SPA ritualai – Veido ir kūno priežiūra',
  },
];

export const RITUAL_THEMES: RitualThemeConfig[] = [
  {
    id: 'poilsis',
    label: 'Poilsis',
    subtitle: 'Šilta, rami vakaro šviesa',
    description:
      'Vaizdinė scena su švelniu bronzos atspalviu ir ramiu vandens raibuliavimu – orientuota į lėtus masažus ir kūno poilsį.',
    matchingServiceIds: [
      'atpalaiduojantys-masazai',
      'klasikiniai-ir-sveikatinantys-masazai',
      'spa-ritualai',
      'kuno-prieziuros-proceduros',
    ],
  },
  {
    id: 'veidas',
    label: 'Veido priežiūra',
    subtitle: 'Gaivi, šviesi dienos šviesa',
    description:
      'Vėsesnis, skaidrus šalavijo ir dramblio kaulo apšvietimas, atspindintis švelnias veido masažo ir priežiūros procedūras.',
    matchingServiceIds: [
      'veido-masazai-ir-proceduros',
      'kuno-prieziuros-proceduros',
      'lazerine-epiliacija',
    ],
  },
  {
    id: 'dviem',
    label: 'Masažas dviem',
    subtitle: 'Jauki žvakių ir smėlio šiluma',
    description:
      'Švelnus dviejų greta sudėtų akmenų ir šiltos auksinės šviesos derinys bendro laiko dviem idėjai.',
    matchingServiceIds: ['masazai-dviem', 'spa-ritualai'],
  },
];

export const GIFT_VOUCHER_AMOUNTS = [50, 75, 100, 150] as const;
