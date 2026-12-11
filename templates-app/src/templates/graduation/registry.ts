import type {
  InvitationContent,
  InvitationTemplateDefinition,
  RsvpFormConfig,
} from '../../types/invitation';

function createGraduationRsvpConfig(
  overrides: Partial<RsvpFormConfig> = {},
): RsvpFormConfig {
  return {
    collectGuestNames: true,
    foodEnabled: true,
    foodLabel: 'Celebration Dinner Selection',
    foodOptions: [
      'Herb-Roasted Atlantic Salmon & Lemon Rice',
      'Braised Beef Short Rib & Garlic Mash',
      'Truffle Wild Mushroom Risotto (V)',
      'Mediterranean Roasted Vegetable Tart (Vegan)',
    ],
    drinkEnabled: true,
    drinkLabel: 'Commencement Toast & Beverage',
    drinkOptions: [
      'Chilled Vintage Brut Champagne',
      'Sparkling Apple & Elderflower Cider (Zero-Proof)',
      'Estate Chardonnay or Pinot Noir',
      'Artisanal Citrus & Mint Spritz',
    ],
    dietaryEnabled: true,
    dietaryLabel: 'Dietary & Allergy Notes',
    dietaryOptions: [
      'Vegetarian',
      'Vegan',
      'Gluten-Free',
      'Dairy-Free',
      'Nut Allergy',
      'Halal',
    ],
    songRequestEnabled: true,
    songRequestLabel: 'Celebration Song Request',
    messageEnabled: true,
    messageLabel: 'Words of Wisdom or Wishes for the Graduate',
    customFields: [
      {
        id: 'grad-ceremony-attendance',
        label: 'Which Moments Will You Join?',
        type: 'choice',
        scope: 'party',
        options: [
          'Commencement Ceremony & Reception',
          'Celebration Reception Only',
        ],
      },
    ],
    ...overrides,
  };
}

/* =====================================================================
   1. GOLDEN TASSEL COMMENCEMENT — SUNSET QUAD & GOLD DIPLOMA SCROLL
   ===================================================================== */
export const GOLDEN_TASSEL_TEMPLATE_ID = 'golden-tassel-commencement';

export const GOLDEN_TASSEL_PALETTE = {
  primaryBlush: '#C6922B',
  dustyRose: '#8F641B',
  peach: '#F5E9CE',
  champagneGold: '#E2B652',
  lightGold: '#FAF0D4',
  ivory: '#FAF5E8',
  warmCocoa: '#241D14',
  deepRose: '#966813',
} as const;

export const GOLDEN_TASSEL_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'CLASS OF 2026',
  introStanzaOne: 'With pride in every late night & milestone —',
  introStanzaTwo: 'celebrate the commencement of',
  partnerOne: 'SOPHIA BENNETT',
  partnerTwo: 'B.A. Economics · Summa Cum Laude',
  weddingDate: 'Saturday, 23 May 2026',
  weddingIsoDate: '2026-05-23T15:00:00+00:00',
  weddingTime: '3:00 PM · Commencement & Lawn Toast',
  venueName: 'Founders Hall & Heritage Quad',
  venueLocation: 'Cambridge, Massachusetts',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Harvard+Yard+Cambridge,+Massachusetts',
  additionalMessage:
    'Join our family beneath the golden elms as Sophia turns her tassel, walks across Founders Stage, and celebrates the next chapter.',
  celebrationDetails: 'CONFERMENT OF DEGREES · CAP TOSS · LAWN RECEPTION',
  rsvpDeadline: 'Kindly respond by 5 May 2026',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createGraduationRsvpConfig({
    foodLabel: 'Commencement Dinner Plate',
    foodOptions: [
      'Pan-Seared New England Sea Bass',
      'Rosemary Filet Mignon & Roasted Shallots',
      'Butternut Sage Agnolotti (V)',
      'Heirloom Harvest Quinoa Bowl (Vegan)',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Golden Quad Triumph Serenade',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Proudly Hosted by the Bennett Family',
  familiesLineTwo: 'Honoring four unforgettable years of scholarship & friendship',
  loveStory: [
    {
      id: 'tassel-m1',
      chapter: 'YEAR 01',
      year: '2022',
      title: 'Matriculation on Heritage Quad',
      location: 'Founders Courtyard',
      story:
        'Unpacked two oversized suitcases, signed the freshman ledger under autumn oaks, and found lifelong friends in Hall 304.',
    },
    {
      id: 'tassel-m2',
      chapter: 'YEAR 02',
      year: '2023',
      title: 'Dean’s Honor List & Policy Fellowship',
      location: 'North Reading Room',
      story:
        'Late-night library espresso, first published student journal paper, and discovering a deep love for global urban economics.',
    },
    {
      id: 'tassel-m3',
      chapter: 'YEAR 03',
      year: '2024',
      title: 'Semester Abroad & Honors Thesis',
      location: 'Oxford & Cambridge',
      story:
        'Spent spring lecturing in seminar halls abroad and drafted a 120-page honors thesis on sustainable city transit.',
    },
    {
      id: 'tassel-m4',
      chapter: 'YEAR 04',
      year: '2026',
      title: 'Summa Cum Laude & Turning the Tassel',
      location: 'Founders Stage',
      story:
        'Four transformative years culminate in gold cords, mortarboards flying into the sunset sky, and a brand-new horizon ahead.',
    },
  ],
  welcomeEventTitle: 'Pre-Ceremony Champagne & Coffee Welcome',
  welcomeEventVenue: 'The Ivy Conservatory Terrace',
  welcomeEventDate: 'Saturday, 23 May 2026 · 2:00 PM',
  welcomeEventNote: 'Chilled prosecco, iced lattes, commemorative programs & family portraits',
  timeline: [
    {
      id: 'tassel-t1',
      time: '2:15 PM',
      title: 'Guest Seating & Academic Processional',
      subtitle: 'Brass quintet prelude & faculty entrance on Heritage Quad',
    },
    {
      id: 'tassel-t2',
      time: '3:00 PM',
      title: 'Conferment of Degrees & Turning of the Tassel',
      subtitle: 'Diploma presentation, honors citations & cap toss celebration',
    },
    {
      id: 'tassel-t3',
      time: '5:00 PM',
      title: 'Golden Hour Portraits & Lawn Aperitif',
      subtitle: 'Family photographs on Founders Steps with chilled champagne',
    },
    {
      id: 'tassel-t4',
      time: '6:30 PM',
      title: 'Commencement Celebration Dinner',
      subtitle: 'Three-course dinner, family toasts & graduation cake cutting',
    },
  ],
  dressCodeTitle: 'Garden Formal & Commencement Gold',
  dressCodeSubtitle:
    'Polished daytime suits, midi dresses, ivory linen, navy, champagne gold, or soft sage—comfortable heels or loafers recommended for the lawn.',
  stayIntro:
    'Reserved ceremony parking is available at North Quad Garage, with campus shuttle carts running directly to Founders Hall.',
  stayConciergeEmail: '',
  stayBookingCode: 'QUAD-2026',
  hotels: [
    {
      id: 'tassel-loc-1',
      name: 'The Charles Heritage Hotel',
      distance: '4 min walk to Founders Quad',
      note: 'Family room block available · Sunday farewell brunch at 10 AM',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Charles+Hotel+Cambridge,+MA',
    },
    {
      id: 'tassel-loc-2',
      name: 'North Quad Visitor Parking',
      distance: '2 min campus shuttle',
      note: 'Complimentary graduation parking pass with code QUAD-2026',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cambridge+University+Parking,+MA',
    },
  ],
  giftHeadline: 'Cheering from the front row is the greatest honor.',
  giftNote:
    'Your encouragement made every milestone possible. Unroll the golden diploma scroll below to leave a wish or contribute to Sophia’s post-grad relocation fund.',
  giftRegistryLabel: 'Next Chapter Relocation & Career Fund',
  giftRegistryDetails: 'Wishes & Future Fund Reference · CLASS-2026-SOPHIA',
};

export const GOLDEN_TASSEL_TEMPLATE: InvitationTemplateDefinition = {
  id: GOLDEN_TASSEL_TEMPLATE_ID,
  category: 'graduation',
  name: 'Golden Tassel',
  subtitle: 'Sunset Quad & Diploma Scroll',
  description:
    'Graduates toss black-and-gold mortarboards against a sunset university hall as a flying cap unrolls a baroque gold-framed ivory diploma—paired with an interactive 3D mortarboard cap-toss stage, 3D flipping honors medallion cards, and an unrollable golden diploma scroll.',
  collection: 'Graduation Collection',
  aspectRatio: '9:16',
  palette: GOLDEN_TASSEL_PALETTE,
  openingVideoUrl: '/media/graduation/golden-tassel-opening.mp4',
  openingPosterUrl: '/media/graduation/golden-tassel-poster.jpg',
  finalBloomFrameUrl: '/media/graduation/golden-tassel-final-frame.jpg',
  defaultContent: GOLDEN_TASSEL_DEFAULT_CONTENT,
};

/* =====================================================================
   2. CRIMSON SEAL CHRONICLE — LIBRARY SCROLL & BRASS WAX SEAL
   ===================================================================== */
export const CRIMSON_SEAL_TEMPLATE_ID = 'crimson-seal-chronicle';

export const CRIMSON_SEAL_PALETTE = {
  primaryBlush: '#8E1B24',
  dustyRose: '#5B2320',
  peach: '#F5E8CE',
  champagneGold: '#C9933B',
  lightGold: '#EFE0BE',
  ivory: '#F9F0DE',
  warmCocoa: '#2E1812',
  deepRose: '#6E121A',
} as const;

export const CRIMSON_SEAL_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'J.D. · 2026',
  introStanzaOne: 'Sealed in crimson wax & quiet perseverance —',
  introStanzaTwo: 'you are cordially invited to the hooding of',
  partnerOne: 'DANIEL MERCER',
  partnerTwo: 'Juris Doctor · Magna Cum Laude',
  weddingDate: 'Sunday, 31 May 2026',
  weddingIsoDate: '2026-05-31T16:00:00+00:00',
  weddingTime: '4:00 PM · Doctoral Hooding & Banquet',
  venueName: 'Alderman Rare Book Library',
  venueLocation: 'New Haven, Connecticut',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sterling+Memorial+Library+New+Haven,+CT',
  additionalMessage:
    'After three years of moot court, candlelit archives, and constitutional briefs, celebrate Daniel’s doctoral hooding in the Great Reading Hall.',
  celebrationDetails: 'ACADEMIC HOODING · LIBRARY TOAST · CANDLELIT BANQUET',
  rsvpDeadline: 'Kindly reply by 12 May 2026',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 5,
  rsvpConfig: createGraduationRsvpConfig({
    foodLabel: 'Library Banquet Entrée',
    foodOptions: [
      'Braised Beef Tenderloin & Port Reduction',
      'Pan-Roasted Halibut & Saffron Fennel',
      'Roasted Duck Confit & Cherry Jus',
      'Wild Porcini & Gruyère Tart (V)',
    ],
    drinkLabel: 'Cellar & Toast Pairing',
    drinkOptions: [
      'Reserve Vintage Champagne',
      'Bordeaux Reserve Red / White',
      'Spiced Crimson Pomegranate Spritz (Zero-Proof)',
      'Aged Espresso Martini',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Great Hall Cello & Piano Prelude',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Celebrated by the Mercer Family & Fellows',
  familiesLineTwo: 'Marking the completion of the Juris Doctor degree',
  loveStory: [
    {
      id: 'crimson-m1',
      chapter: 'FOLIO I',
      year: '2023',
      title: 'The First Casebook & Convocation',
      location: 'Sterling Reading Room',
      story:
        'Entered the vaulted gothic halls with crisp leather notebooks, endless case briefs, and the quiet resolve to advocate for justice.',
    },
    {
      id: 'crimson-m2',
      chapter: 'FOLIO II',
      year: '2024',
      title: 'Moot Court Finalist & Law Review',
      location: 'Appellate Chamber',
      story:
        'Delivered oral arguments before federal judges and served as Senior Articles Editor on the university Law Review.',
    },
    {
      id: 'crimson-m3',
      chapter: 'FOLIO III',
      year: '2025',
      title: 'Pro Bono Legal Clinic Fellowship',
      location: 'New Haven Civil Clinic',
      story:
        'Represented local families in housing advocacy—turning years of study into real-world impact for our community.',
    },
    {
      id: 'crimson-m4',
      chapter: 'FOLIO IV',
      year: '2026',
      title: 'Crimson Hooding & Bar Horizon',
      location: 'Alderman Great Hall',
      story:
        'The parchment scroll is sealed in crimson wax as Daniel receives the doctoral hood surrounded by mentors, family, and friends.',
    },
  ],
  welcomeEventTitle: 'Scholars’ Courtyard Aperitif',
  welcomeEventVenue: 'Cloister Oak Gallery',
  welcomeEventDate: 'Sunday, 31 May 2026 · 3:15 PM',
  welcomeEventNote: 'Acoustic string trio, vintage sparkling pours & doctoral portrait session',
  timeline: [
    {
      id: 'crimson-t1',
      time: '4:00 PM',
      title: 'Doctoral Hooding Ceremony',
      subtitle: 'Faculty robing, Latin citation & conferral of the Juris Doctor',
    },
    {
      id: 'crimson-t2',
      time: '5:30 PM',
      title: 'Cloister Toast & Parchment Signing',
      subtitle: 'Sign Daniel’s leather-bound commencement chronicle in the courtyard',
    },
    {
      id: 'crimson-t3',
      time: '6:45 PM',
      title: 'Candlelit Library Banquet',
      subtitle: 'Seated dinner beneath stained glass with family & mentor toasts',
    },
    {
      id: 'crimson-t4',
      time: '8:45 PM',
      title: 'Dessert Library & Espresso Bar',
      subtitle: 'Warm dark-chocolate torte, nightcaps & celebratory photos',
    },
  ],
  dressCodeTitle: 'Academic Black Tie Optional',
  dressCodeSubtitle:
    'Tailored dark suits, floor-length or cocktail dresses in crimson burgundy, mahogany, antique gold, ivory, or deep navy.',
  stayIntro:
    'Valet parking awaits at the Alderman Library West Gate, steps from downtown New Haven’s historic boutique hotels.',
  stayConciergeEmail: '',
  stayBookingCode: 'SEAL-2026',
  hotels: [
    {
      id: 'crimson-loc-1',
      name: 'The Study at Chapel Street',
      distance: '3 min walk to Library Hall',
      note: 'Sunlit literary suites with complimentary morning espresso bar',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Study+at+Yale+New+Haven,+CT',
    },
    {
      id: 'crimson-loc-2',
      name: 'Omni New Haven Heritage',
      distance: '6 min walk across the Green',
      note: 'Panoramic rooftop lounge · Mentions code SEAL-2026 for guests',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Omni+New+Haven+Hotel,+CT',
    },
  ],
  giftHeadline: 'Your wisdom and belief carried every chapter to this seal.',
  giftNote:
    'No gifts are expected—press the crimson wax seal below to read Daniel’s future clerkship note and leave a handwritten keepsake.',
  giftRegistryLabel: 'Federal Clerkship & Law Library Fund',
  giftRegistryDetails: 'Keepsake Folio Reference · MERCER-JD-2026',
};

export const CRIMSON_SEAL_TEMPLATE: InvitationTemplateDefinition = {
  id: CRIMSON_SEAL_TEMPLATE_ID,
  category: 'graduation',
  name: 'Crimson Seal',
  subtitle: 'Library Scroll & Wax Emblem',
  description:
    'A crimson velvet ribbon unties across a candlelit mahogany desk as a brass stamp presses a glowing graduation wax seal onto antique parchment—featuring an interactive 3D press-the-wax-seal countdown, 3D turning archival folio chapters, and a crimson-ribbon keepsake ledger.',
  collection: 'Graduation Collection',
  aspectRatio: '9:16',
  palette: CRIMSON_SEAL_PALETTE,
  openingVideoUrl: '/media/graduation/crimson-seal-opening.mp4',
  openingPosterUrl: '/media/graduation/crimson-seal-poster.jpg',
  finalBloomFrameUrl: '/media/graduation/crimson-seal-final-frame.jpg',
  defaultContent: CRIMSON_SEAL_DEFAULT_CONTENT,
};

/* =====================================================================
   3. WHITE COAT ASCENT — MEDICAL SCHOOL / MD GRADUATION
   ===================================================================== */
export const WHITE_COAT_TEMPLATE_ID = 'white-coat-ascent';

export const WHITE_COAT_PALETTE = {
  primaryBlush: '#0A2431',
  dustyRose: '#168A96',
  peach: '#2CE3EA',
  champagneGold: '#C89B3C',
  lightGold: '#EFE3C2',
  ivory: '#0A2431',
  warmCocoa: '#FBF9F4',
  deepRose: '#1FA9B4',
} as const;

export const WHITE_COAT_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'M.D. · 2026',
  introStanzaOne: 'From first heartbeat to the Hippocratic Oath —',
  introStanzaTwo: 'celebrate the medical graduation of',
  partnerOne: 'DR. MAYA PATEL',
  partnerTwo: 'Doctor of Medicine · Cardiology Match',
  weddingDate: 'Saturday, 16 May 2026',
  weddingIsoDate: '2026-05-16T17:30:00+00:00',
  weddingTime: '5:30 PM · Hooding & White Coat Gala',
  venueName: 'Pavilion of Medicine & Glass Atrium',
  venueLocation: 'Boston, Massachusetts',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Longwood+Medical+Area+Boston,+MA',
  additionalMessage:
    'After countless clinical rotations, 36-hour call shifts, and years of dedication, join us as Maya takes the Physician’s Oath and steps into Residency.',
  celebrationDetails: 'PHYSICIAN’S OATH · MD HOODING · ATRIUM GALA DINNER',
  rsvpDeadline: 'Kindly RSVP by 1 May 2026',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createGraduationRsvpConfig({
    foodLabel: 'Gala Dinner Course',
    foodOptions: [
      'Miso-Glazed Black Cod & Forbidden Rice',
      'Herb-Crusted Lamb Rack & Rosemary Jus',
      'Saffron Paneer & Roasted Cauliflower Medallion (V)',
      'Charred Asparagus & Wild Mushroom Polenta (Vegan)',
    ],
    drinkLabel: 'Atrium Bar Pairing',
    drinkOptions: [
      'Vintage Blanc de Blancs Champagne',
      'Botanical Cucumber & Yuzu Tonic (Zero-Proof)',
      'Sommelier Coastal Wine Pairing',
      'Spiced Cardamom & Ginger Elixir',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Atrium Resonance Ambient Strings',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Hosted with Immense Pride by the Patel Family',
  familiesLineTwo: 'Celebrating the conferral of the Doctor of Medicine degree',
  loveStory: [
    {
      id: 'coat-m1',
      chapter: 'STAGE 01',
      year: '2022',
      title: 'White Coat Ceremony & Anatomy Lab',
      location: 'Medical Amphitheater',
      story:
        'Slipped on the crisp white coat for the first time, clipped a teal stethoscope around the neck, and vowed to serve with compassion.',
    },
    {
      id: 'coat-m2',
      chapter: 'STAGE 02',
      year: '2024',
      title: 'Clinical Rotations & First Code Save',
      location: 'Boston Teaching Hospital',
      story:
        'From sunrise rounding in cardiology to midnight ICU calls, textbook science transformed into human care at the bedside.',
    },
    {
      id: 'coat-m3',
      chapter: 'STAGE 03',
      year: '2025',
      title: 'Published Cardiac Research & Honors',
      location: 'Translational Heart Institute',
      story:
        'Led clinical telemetry research in preventive cardiology and received the Compassionate Physician Distinction.',
    },
    {
      id: 'coat-m4',
      chapter: 'STAGE 04',
      year: '2026',
      title: 'Match Day & Doctor of Medicine',
      location: 'Glass Atrium Pavilion',
      story:
        'Opened the Match Day envelope to our dream Cardiology Residency—ready to take the Physician’s Oath with everyone we love.',
    },
  ],
  welcomeEventTitle: 'Pre-Gala Stethoscope & Champagne Toast',
  welcomeEventVenue: 'Skyline Conservatory Lounge',
  welcomeEventDate: 'Saturday, 16 May 2026 · 4:45 PM',
  welcomeEventNote: 'Signature mocktails, chilled champagne & commemorative family portraits',
  timeline: [
    {
      id: 'coat-t1',
      time: '5:30 PM',
      title: 'MD Hooding & Physician’s Oath',
      subtitle: 'Processional, doctoral hooding & recitation of the Hippocratic Oath',
    },
    {
      id: 'coat-t2',
      time: '6:45 PM',
      title: 'Glass Atrium Cocktail Hour',
      subtitle: 'Passed hors d’oeuvres, jazz quartet & celebration photos with Dr. Patel',
    },
    {
      id: 'coat-t3',
      time: '7:45 PM',
      title: 'White Coat Gala Dinner & Speeches',
      subtitle: 'Family toasts, residency announcement & celebratory dinner',
    },
    {
      id: 'coat-t4',
      time: '9:30 PM',
      title: 'Dancing & Late-Night Espresso Bar',
      subtitle: 'Celebration dance floor & artisanal desserts beneath the glass dome',
    },
  ],
  dressCodeTitle: 'Midnight Formal & Surgical Gold',
  dressCodeSubtitle:
    'Cocktail or evening formal attire in midnight navy, emerald teal, crisp ivory, champagne gold, or classic black.',
  stayIntro:
    'Direct garage access is beneath the Pavilion of Medicine, with complimentary evening shuttle service to Back Bay hotels.',
  stayConciergeEmail: '',
  stayBookingCode: 'MD-2026',
  hotels: [
    {
      id: 'coat-loc-1',
      name: 'The Newbury Boston',
      distance: '8 min private shuttle',
      note: 'Park-view suites & Sunday graduation brunch for visiting family',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Newbury+Boston,+MA',
    },
    {
      id: 'coat-loc-2',
      name: 'Longwood Medical Atrium Garage',
      distance: 'Direct elevator to Atrium',
      note: 'Validated evening parking with code MD-2026',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Longwood+Medical+Area+Parking+Boston,+MA',
    },
  ],
  giftHeadline: 'Your love kept our pulse steady through every night shift.',
  giftNote:
    'Tap the white-coat tribute pocket below to view Dr. Patel’s Residency Launch details and leave a personal note for her first year on the wards.',
  giftRegistryLabel: 'Cardiology Residency Relocation & Lounge Fund',
  giftRegistryDetails: 'Residency Tribute Reference · DR-PATEL-MD26',
};

export const WHITE_COAT_TEMPLATE: InvitationTemplateDefinition = {
  id: WHITE_COAT_TEMPLATE_ID,
  category: 'graduation',
  name: 'White Coat Ascent',
  subtitle: 'Medical MD · ECG & Caduceus',
  description:
    'A glowing cyan ECG heartbeat transforms into a stethoscope and white doctor’s coat beneath a golden caduceus mortarboard crest—paired with an interactive live-animated ECG pulse countdown, 3D flipping clinical rotation cards, and a white-coat pocket tribute reveal.',
  collection: 'Graduation Collection',
  aspectRatio: '9:16',
  palette: WHITE_COAT_PALETTE,
  openingVideoUrl: '/media/graduation/white-coat-opening.mp4',
  openingPosterUrl: '/media/graduation/white-coat-poster.jpg',
  finalBloomFrameUrl: '/media/graduation/white-coat-final-frame.jpg',
  defaultContent: WHITE_COAT_DEFAULT_CONTENT,
};

/* =====================================================================
   4. BLUEPRINT HORIZON — ARCHITECTURE & ENGINEERING GRADUATION
   ===================================================================== */
export const BLUEPRINT_HORIZON_TEMPLATE_ID = 'blueprint-horizon';

export const BLUEPRINT_HORIZON_PALETTE = {
  primaryBlush: '#1E293B',
  dustyRose: '#C86428',
  peach: '#E8DFD1',
  champagneGold: '#D47B42',
  lightGold: '#F3ECE2',
  ivory: '#FAF9F6',
  warmCocoa: '#1E293B',
  deepRose: '#A64D1A',
} as const;

export const BLUEPRINT_HORIZON_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'M.ARCH · 2026',
  introStanzaOne: 'From first graphite elevation to built horizon —',
  introStanzaTwo: 'celebrate the thesis & graduation of',
  partnerOne: 'LIAM CASTELLO',
  partnerTwo: 'Master of Architecture · Design Honors',
  weddingDate: 'Friday, 29 May 2026',
  weddingIsoDate: '2026-05-29T18:00:00+00:00',
  weddingTime: '6:00 PM · Thesis Exhibition & Pavilion Toast',
  venueName: 'North Glass Design Pavilion',
  venueLocation: 'Chicago, Illinois',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Crown+Hall+IIT+Chicago,+Illinois',
  additionalMessage:
    'Walk through the final thesis models at sunset, raise a glass beneath the cantilevered roof, and celebrate Liam’s Master of Architecture degree.',
  celebrationDetails: 'THESIS GALLERY · PAVILION CEREMONY · ROOFTOP DINNER',
  rsvpDeadline: 'Kindly reply by 10 May 2026',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 5,
  rsvpConfig: createGraduationRsvpConfig({
    foodLabel: 'Pavilion Reception Menu',
    foodOptions: [
      'Cedar-Planked Great Lakes Whitefish',
      'Espresso-Rubbed Bavette Steak & Charred Leeks',
      'Roasted Maitake & Polenta Stack (V)',
      'Smoked Eggplant & Heirloom Tomato Galette (Vegan)',
    ],
    drinkLabel: 'Studio Bar Selection',
    drinkOptions: [
      'Architectural Dry Brut Sparkling',
      'Copper-Spiced Grapefruit Negroni',
      'Drafting-House Espresso Tonic (Zero-Proof)',
      'Small-Batch Pinot Noir / Sauvignon Blanc',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Glass Pavilion Sunset Acoustic Trio',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Presented by the Castello Family & Studio Faculty',
  familiesLineTwo: 'Celebrating the Master of Architecture thesis & commencement',
  loveStory: [
    {
      id: 'blue-m1',
      chapter: 'PLAN 01',
      year: '2021',
      title: 'Drafting Table & First Basswood Model',
      location: 'Studio Mezzanine B',
      story:
        'Countless rolls of trace paper, X-Acto blades, and sunrise critiques that taught us how light shapes every room.',
    },
    {
      id: 'blue-m2',
      chapter: 'PLAN 02',
      year: '2023',
      title: 'Timber Pavilion Design-Build',
      location: 'Lakefront Workshop',
      story:
        'Designed and fabricated a full-scale sunlit cedar community pavilion with fellow studio architects along the lakefront.',
    },
    {
      id: 'blue-m3',
      chapter: 'PLAN 03',
      year: '2025',
      title: 'Venice Biennale Research Studio',
      location: 'Venice & Chicago',
      story:
        'Studied adaptive civic courtyards abroad and refined a sustainable glass-and-timber civic library thesis.',
    },
    {
      id: 'blue-m4',
      chapter: 'PLAN 04',
      year: '2026',
      title: 'Thesis Jury Distinction & M.Arch Degree',
      location: 'North Glass Pavilion',
      story:
        'The final architectural model stands illuminated in copper sunset light—ready to unveil the exhibition with family and friends.',
    },
  ],
  welcomeEventTitle: 'Thesis Scale-Model Gallery Preview',
  welcomeEventVenue: 'South Drafting Atrium',
  welcomeEventDate: 'Friday, 29 May 2026 · 5:15 PM',
  welcomeEventNote: 'Guided tour of architectural models, copper-foil drawings & chilled aperitifs',
  timeline: [
    {
      id: 'blue-t1',
      time: '5:30 PM',
      title: 'Thesis Exhibition & Model Walkthrough',
      subtitle: 'Explore 3D balsa models, elevation drawings & studio archive',
    },
    {
      id: 'blue-t2',
      time: '6:30 PM',
      title: 'Pavilion Diploma Conferral & Toast',
      subtitle: 'Commencement remarks, hooding & sunset champagne on the terrace',
    },
    {
      id: 'blue-t3',
      time: '7:30 PM',
      title: 'Long-Table Architectural Dinner',
      subtitle: 'Seasonal Chicago tasting menu beneath the illuminated glass canopy',
    },
    {
      id: 'blue-t4',
      time: '9:15 PM',
      title: 'Skyline Lounge & Espresso Digestifs',
      subtitle: 'Acoustic jazz set, photo deck & signing of the thesis monograph',
    },
  ],
  dressCodeTitle: 'Modern Architectural Cocktail',
  dressCodeSubtitle:
    'Clean tailored silhouettes in blueprint slate, warm sand, terracotta copper, crisp chalk white, or matte charcoal.',
  stayIntro:
    'Complimentary valet is available at the North Glass Pavilion entrance, 10 minutes from Downtown River North hotels.',
  stayConciergeEmail: '',
  stayBookingCode: 'GRID-2026',
  hotels: [
    {
      id: 'blue-loc-1',
      name: 'The Langham Riverfront',
      distance: '10 min cab to Pavilion',
      note: 'Iconic Mies van der Rohe tower · Family rate with code GRID-2026',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Langham+Chicago,+IL',
    },
    {
      id: 'blue-loc-2',
      name: 'Chicago Athletic Design Hotel',
      distance: '9 min to Design Quad',
      note: 'Historic Venetian Gothic architecture overlooking Millennium Park',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chicago+Athletic+Association+Hotel,+IL',
    },
  ],
  giftHeadline: 'Every structure stands stronger for the people who support it.',
  giftNote:
    'Unseal the drafting tube below to view Liam’s architectural monograph & studio launch details, or bring your warmest wishes to the pavilion.',
  giftRegistryLabel: 'Architectural Monograph & Studio Launch Fund',
  giftRegistryDetails: 'Drafting Tube Reference · ARCH-CASTELLO-26',
};

export const BLUEPRINT_HORIZON_TEMPLATE: InvitationTemplateDefinition = {
  id: BLUEPRINT_HORIZON_TEMPLATE_ID,
  category: 'graduation',
  name: 'Blueprint Horizon',
  subtitle: 'Architecture & 3D Scale Model',
  description:
    'A graphite pencil drafts a blueprint that extrudes upward into a 3D balsa-and-glass pavilion and copper graduation crest—paired with an interactive 3D isometric Wireframe/Model toggle countdown, interactive 3D floorplan pin explorer, and a drafting-tube portfolio reveal.',
  collection: 'Graduation Collection',
  aspectRatio: '9:16',
  palette: BLUEPRINT_HORIZON_PALETTE,
  openingVideoUrl: '/media/graduation/blueprint-horizon-opening.mp4',
  openingPosterUrl: '/media/graduation/blueprint-horizon-poster.jpg',
  finalBloomFrameUrl: '/media/graduation/blueprint-horizon-final-frame.jpg',
  defaultContent: BLUEPRINT_HORIZON_DEFAULT_CONTENT,
};

export const GRADUATION_TEMPLATES: readonly InvitationTemplateDefinition[] = [
  GOLDEN_TASSEL_TEMPLATE,
  CRIMSON_SEAL_TEMPLATE,
  WHITE_COAT_TEMPLATE,
  BLUEPRINT_HORIZON_TEMPLATE,
];
