import type { InvitationContent, InvitationTemplateDefinition } from '../types/invitation';

export const PETAL_ATELIER_TEMPLATE_ID = 'petal-atelier-origami-bloom';

export const PETAL_ATELIER_PALETTE = {
  primaryBlush: '#DFA8A4',
  dustyRose: '#C68B87',
  peach: '#EACDB4',
  champagneGold: '#C7A56B',
  lightGold: '#E8D5A5',
  ivory: '#F6EEE5',
  warmCocoa: '#6B5147',
  deepRose: '#8C4F50',
} as const;

export const PETAL_ATELIER_WATERCOLOR_ASSETS = {
  villaComo: '/assets/templates/petal-atelier/images/romantic_villa_como_watercolor_1795759126727.jpg',
  aperitivo: '/assets/templates/petal-atelier/images/welcome_aperitivo_watercolor_1795759128309.jpg',
  dressCode: '/assets/templates/petal-atelier/images/dress_code_garden_watercolor_1795759129116.jpg',
  lakeHotel: '/assets/templates/petal-atelier/images/lake_como_hotel_watercolor_1795759130449.jpg',
  floralCrest: '/assets/templates/petal-atelier/images/origami_floral_crest_watercolor_1795759131640.jpg',
} as const;

export const PETAL_ATELIER_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'S & M',
  introStanzaOne: 'With hearts filled with love\nand dreams that have blossomed,',
  introStanzaTwo: 'we invite you to celebrate\nthe beginning of our forever.',
  partnerOne: 'SOFIA',
  partnerTwo: 'MATTEO',
  weddingDate: 'Saturday, 19 June 2027',
  weddingIsoDate: '2027-06-19T17:00:00+02:00',
  weddingTime: "Five o'clock in the evening",
  venueName: 'Villa Balbiano',
  venueLocation: 'Lake Como, Italy',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Villa+Balbiano,+Lake+Como,+Italy',
  additionalMessage: 'An evening of love,\nlaughter, and timeless memories.',
  celebrationDetails: 'DINNER · MUSIC · CELEBRATION',
  rsvpDeadline: 'Kindly RSVP by 20 May 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  musicEnabled: true,
  musicTitle: 'Origami Bloom Piano Theme',
  musicUrl: '/assets/templates/shared/audio/theme.mp3',
  familiesLineOne: 'Arthur & Claire Bennett',
  familiesLineTwo: 'Thomas & Eleanor Vance',
  loveStory: [
    {
      id: 'chapter-one',
      chapter: '01',
      year: '2022',
      title: 'A Rainy Evening in the Old Quarter',
      location: 'Milan, Italy',
      story:
        'Two umbrellas, one quiet bookshop doorway, and a conversation over warm coffee that lingered long past closing time.',
    },
    {
      id: 'chapter-two',
      chapter: '02',
      year: '2024',
      title: 'Autumn Among the Hills',
      location: 'Florence, Italy',
      story:
        'Golden afternoons sketching olive groves, slow dinners by candlelight, and the quiet certainty that we had found home.',
    },
    {
      id: 'chapter-three',
      chapter: '03',
      year: '2026',
      title: 'A Promise by the Water',
      location: 'Lake Como, Italy',
      story:
        'At twilight aboard a classic wooden boat beneath blossoming lakeside terraces, Matteo asked—and our forever bloomed.',
    },
  ],
  welcomeEventTitle: 'Welcome Sunset Reception',
  welcomeEventVenue: 'The Lakeside Terrace Gardens',
  welcomeEventDate: 'Friday, 18 June 2027 · 6:00 PM',
  welcomeEventNote: 'Sunset champagne, acoustic strings & seasonal garden bites',
  timeline: [
    {
      id: 'arrival',
      time: '4:30 PM',
      title: 'Lakeside Boat Arrival',
      subtitle: 'Welcome refreshments along the cypress promenade',
    },
    {
      id: 'ceremony',
      time: '5:00 PM',
      title: 'Garden Vows Ceremony',
      subtitle: 'Botanical garden ceremony overlooking the water',
    },
    {
      id: 'cocktail',
      time: '6:15 PM',
      title: 'Champagne Cocktail Hour',
      subtitle: 'Handcrafted bites & live string quartet on the lawn',
    },
    {
      id: 'dinner',
      time: '7:45 PM',
      title: 'Candlelit Terrace Dinner',
      subtitle: 'Seasonal fine dining tasting menu beneath the stars',
    },
    {
      id: 'dancing',
      time: '10:30 PM',
      title: 'First Dance & Midnight Celebration',
      subtitle: 'Wedding cake, signature cocktails & dancing until late',
    },
  ],
  dressCodeTitle: 'Garden Formal Attire',
  dressCodeSubtitle:
    'Light summer elegance in soft blush, champagne ivory, peach silk, and olive sage. Kindly avoid pure white.',
  stayIntro:
    'We have reserved preferential guest suites near Villa Balbiano, with private water taxis departing each evening.',
  stayConciergeEmail: 'concierge@lakesideweddingtravel.com',
  stayBookingCode: 'SOFIA-MATTEO27',
  hotels: [
    {
      id: 'tremezzo',
      name: 'Grand Hotel Tremezzo',
      distance: '6 min by private boat',
      note: 'Historic lakeside retreat with floating botanical pool & spa',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Tremezzo,+Lake+Como,+Italy',
    },
    {
      id: 'bellagio',
      name: 'Hotel Belvedere Bellagio',
      distance: '10 min across the bay',
      note: 'Panoramic terraced suites overlooking the tranquil bay',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Belvedere+Bellagio,+Lake+Como,+Italy',
    },
  ],
  giftHeadline: 'Your presence at our wedding is our greatest gift.',
  giftNote:
    'If you wish to share an additional token of love, we have created a honeymoon & home keepsake fund.',
  giftRegistryLabel: 'Honeymoon & Home Keepsake Fund',
  giftRegistryDetails: 'Account Reference: SOFIA-MATTEO-2027 · Wedding Keepsake Registry',
};

export const PETAL_ATELIER_TEMPLATE: InvitationTemplateDefinition = {
  id: PETAL_ATELIER_TEMPLATE_ID,
  name: 'Petal Atelier',
  subtitle: 'Origami Bloom',
  description:
    'An elegant origami flower unfolds into a romantic invitation, where delicate paper petals embrace the celebration details.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: PETAL_ATELIER_PALETTE,
  openingVideoUrl: '/assets/templates/petal-atelier/opening.mp4',
  openingPosterUrl: '/assets/templates/petal-atelier/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/petal-atelier/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
  defaultContent: PETAL_ATELIER_DEFAULT_CONTENT,
};

export const GILDED_KEEPSAKE_TEMPLATE_ID = 'gilded-keepsake-secret-folio';

export const GILDED_KEEPSAKE_PALETTE = {
  primaryBlush: '#EAE0D2',
  dustyRose: '#7C8A6E',
  peach: '#F3E7CC',
  champagneGold: '#B8934A',
  lightGold: '#E4CCA0',
  ivory: '#FBF7EF',
  warmCocoa: '#4A392B',
  deepRose: '#9E7834',
} as const;

export const GILDED_KEEPSAKE_ARTWORK_ASSETS = {
  coupleGarden: '/assets/templates/gilded-keepsake/images/gilded_couple_chateau_garden_1795860519664.jpg',
  parisBookshop: '/assets/templates/gilded-keepsake/images/gilded_paris_bookshop_story_1795860519615.jpg',
  conservatorySoiree: '/assets/templates/gilded-keepsake/images/gilded_conservatory_soiree_1795860521791.jpg',
  heirloomAttire: '/assets/templates/gilded-keepsake/images/gilded_heirloom_attire_1795860522561.jpg',
  versaillesEstate: '/assets/templates/gilded-keepsake/images/gilded_versailles_estate_1795860523944.jpg',
  keepsakeDoorsFront: '/assets/templates/gilded-keepsake/images/gilded_keepsake_doors_front_1795861223436.jpg',
  keepsakeInteriorTray: '/assets/templates/gilded-keepsake/images/gilded_keepsake_velvet_interior_1795861222161.jpg',
} as const;

export const GILDED_KEEPSAKE_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'C & J',
  introStanzaOne: 'Two lives bound by quiet wonder\nand a key kept close to the heart,',
  introStanzaTwo: 'we warmly invite you to witness\nthe opening of our forever.',
  partnerOne: 'CLARA',
  partnerTwo: 'JULIAN',
  weddingDate: 'Saturday, 18 September 2027',
  weddingIsoDate: '2027-09-18T16:30:00+02:00',
  weddingTime: "Four-thirty in the afternoon",
  venueName: 'Château de Villette',
  venueLocation: 'Versailles, France',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chateau+de+Villette,+France',
  additionalMessage: 'A candlelit evening of vows,\nstring music, and timeless celebration.',
  celebrationDetails: 'CEREMONY · BANQUET · GRAND WALTZ',
  rsvpDeadline: 'Kindly RSVP by 15 August 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  musicEnabled: true,
  musicTitle: 'Gilded Keepsake Chamber Theme',
  musicUrl: '/assets/templates/shared/audio/theme.mp3',
  familiesLineOne: 'William & Margaret Sterling',
  familiesLineTwo: 'Henry & Beatrice Laurent',
  loveStory: [
    {
      id: 'keepsake-one',
      chapter: '01',
      year: '2022',
      title: 'The Antique Bookshop on Rue Jacob',
      location: 'Paris, France',
      story:
        'Reaching for the same linen-bound poetry edition on a sunlit Saturday morning turned a fleeting smile into hours of conversation over espresso.',
    },
    {
      id: 'keepsake-two',
      chapter: '02',
      year: '2024',
      title: 'Lanterns Beneath the Orangery',
      location: 'Provence, France',
      story:
        'Warm evenings under fragrant white gardenias, handwritten postcards tucked inside jacket pockets, and the unmistakable calm of knowing we belonged together.',
    },
    {
      id: 'keepsake-three',
      chapter: '03',
      year: '2026',
      title: 'The Key to Forever',
      location: 'Versailles, France',
      story:
        'Beside the reflecting pools at twilight, Julian presented an engraved brass keepsake box holding a single promise—and Clara said yes.',
    },
  ],
  welcomeEventTitle: 'Candlelit Conservatory Soirée',
  welcomeEventVenue: 'The Glasshouse Courtyard',
  welcomeEventDate: 'Friday, 17 September 2027 · 6:30 PM',
  welcomeEventNote: 'Vintage champagne, solo harp & twilight garden canapés',
  timeline: [
    {
      id: 'courtyard-arrival',
      time: '4:00 PM',
      title: 'Courtyard Chamber Arrival',
      subtitle: 'Chilled champagne & string trio along the limestone colonnade',
    },
    {
      id: 'garden-vows',
      time: '4:30 PM',
      title: 'Secret Garden Vows',
      subtitle: 'Intimate ceremony framed by white gardenias and gilded arches',
    },
    {
      id: 'harp-promenade',
      time: '5:45 PM',
      title: 'Reflecting Pool Cocktail Hour',
      subtitle: 'Artisanal hors d’oeuvres & golden-hour portraits on the terrace',
    },
    {
      id: 'orangery-banquet',
      time: '7:30 PM',
      title: 'Candlelit Orangery Banquet',
      subtitle: 'Four-course French seasonal dinner & heartfelt toasts by candlelight',
    },
    {
      id: 'ballroom-waltz',
      time: '10:15 PM',
      title: 'Grand Ballroom Waltz & Finale',
      subtitle: 'Champagne tower, live orchestra & dancing past midnight',
    },
  ],
  dressCodeTitle: 'Heirloom Black Tie',
  dressCodeSubtitle:
    'Timeless evening attire in champagne satin, burnished gold, gardenia sage, and classic black tie. Kindly avoid pure white.',
  stayIntro:
    'Curated historic residences lie just minutes from Château de Villette, with private evening chauffeurs arranged for all guests.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'le-louis',
      name: 'Hôtel Le Louis Versailles',
      distance: '12 min by estate chauffeur',
      note: 'Restored 19th-century residence with sunlit gilded salons & courtyard bar',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Le+Louis+Versailles,+France',
    },
    {
      id: 'trianon-palace',
      name: 'Waldorf Astoria Trianon Pavilion',
      distance: '15 min through royal parkland',
      note: 'Serene garden-view suites and spa overlooking timeless wooded avenues',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Waldorf+Astoria+Versailles+Trianon+Palace',
    },
  ],
  giftHeadline: 'Your presence at our celebration is the greatest treasure of all.',
  giftNote:
    'Should you wish to share a lasting keepsake, we have opened a honeymoon & heirloom home fund.',
  giftRegistryLabel: 'Heirloom Honeymoon & Home Fund',
  giftRegistryDetails: 'Registry Reference: CLARA-JULIAN-2027 · Château Keepsake Registry',
};

export const GILDED_KEEPSAKE_TEMPLATE: InvitationTemplateDefinition = {
  id: GILDED_KEEPSAKE_TEMPLATE_ID,
  name: 'Gilded Keepsake',
  subtitle: 'Secret Folio',
  description:
    'An antique golden skeleton key unlocks an embossed ivory double-door keepsake book, unveiling a luminous gilded baroque arch framed in white gardenias.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: GILDED_KEEPSAKE_PALETTE,
  openingVideoUrl: '/assets/templates/gilded-keepsake/opening.mp4',
  openingPosterUrl: '/assets/templates/gilded-keepsake/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/gilded-keepsake/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/gilded-keepsake/final-frame.jpg',
  defaultContent: GILDED_KEEPSAKE_DEFAULT_CONTENT,
};

export const EMERALD_IRIS_TEMPLATE_ID = 'emerald-iris-imperial-atelier';

export const EMERALD_IRIS_PALETTE = {
  primaryBlush: '#0E3324',
  dustyRose: '#365B46',
  peach: '#F1E6D0',
  champagneGold: '#C9A048',
  lightGold: '#F5DFA0',
  ivory: '#FAF5EA',
  warmCocoa: '#123D2B',
  deepRose: '#9A7428',
} as const;

export const EMERALD_IRIS_ARTWORK_ASSETS = {
  coupleFlorentine: '/assets/templates/emerald-iris/images/emerald_couple_florentine_lily_1796028433715.jpg',
  storyConservatory: '/assets/templates/emerald-iris/images/emerald_story_botanical_conservatory_1796028434962.jpg',
  welcomeCloister: '/assets/templates/emerald-iris/images/emerald_welcome_palazzo_cloister_1796028434848.jpg',
  attireSalon: '/assets/templates/emerald-iris/images/emerald_attire_velvet_salon_1796028439189.jpg',
  florencePalazzo: '/assets/templates/emerald-iris/images/emerald_florence_palazzo_stay_1796028438003.jpg',
  irisVaultFrame: '/assets/templates/emerald-iris/images/emerald_iris_velvet_vault_1796028438479.jpg',
} as const;

export const EMERALD_IRIS_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'E & S',
  introStanzaOne: 'Beneath sculpted marble arches\nand white lilies blooming at dusk,',
  introStanzaTwo: 'we joyfully invite you to witness\nthe unveiling of our forever.',
  partnerOne: 'ELEANOR',
  partnerTwo: 'SEBASTIAN',
  weddingDate: 'Saturday, 16 October 2027',
  weddingIsoDate: '2027-10-16T16:30:00+02:00',
  weddingTime: 'Four-thirty in the afternoon',
  venueName: 'Palazzo Corsini',
  venueLocation: 'Florence, Italy',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Palazzo+Corsini,+Florence,+Italy',
  additionalMessage: 'A candlelit Florentine evening of vows,\nchamber strings, and timeless celebration.',
  celebrationDetails: 'CEREMONY · CLOISTER BANQUET · MIDNIGHT BALL',
  rsvpDeadline: 'Kindly RSVP by 10 September 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  musicEnabled: true,
  musicTitle: 'Florentine Iris Chamber Suite',
  musicUrl: '/assets/templates/shared/audio/theme.mp3',
  familiesLineOne: 'Edward & Victoria Ashworth',
  familiesLineTwo: 'Alessandro & Sofia Moretti',
  loveStory: [
    {
      id: 'iris-one',
      chapter: '01',
      year: '2021',
      title: 'The Botanical Glasshouse at Dusk',
      location: 'Kew Gardens, London',
      story:
        'Sheltering from an October rainstorm beneath arched iron glass, we spent two hours sketching white lilies and talking until the lanterns flickered on.',
    },
    {
      id: 'iris-two',
      chapter: '02',
      year: '2024',
      title: 'A Compass Across Tuscany',
      location: 'Siena & Florence, Italy',
      story:
        'Wandering quiet Renaissance courtyards, collecting antique brass engravings, and discovering that every compass needle pointed us home to one another.',
    },
    {
      id: 'iris-three',
      chapter: '03',
      year: '2026',
      title: 'Beneath the Cypress Colonnade',
      location: 'Florence, Italy',
      story:
        'As golden twilight settled over the Arno River, Sebastian opened an heirloom emerald velvet medallion—and Eleanor smiled yes before a word was finished.',
    },
  ],
  welcomeEventTitle: 'Candlelit Cloister Aperitivo',
  welcomeEventVenue: 'The Loggia del Giardino',
  welcomeEventDate: 'Friday, 15 October 2027 · 6:30 PM',
  welcomeEventNote: 'Vintage Franciacorta, cello duet & Florentine twilight bites',
  timeline: [
    {
      id: 'palazzo-arrival',
      time: '4:00 PM',
      title: 'Courtyard Procession & Welcome',
      subtitle: 'Chilled champagne beneath the vaulted Renaissance loggia',
    },
    {
      id: 'lily-ceremony',
      time: '4:30 PM',
      title: 'Vows in the Lily Garden',
      subtitle: 'Intimate ceremony framed by cypresses and white porcelain blooms',
    },
    {
      id: 'cloister-cocktails',
      time: '5:45 PM',
      title: 'Golden-Hour Cloister Cocktails',
      subtitle: 'Live chamber quartet, artisanal bites & sunset terrace portraits',
    },
    {
      id: 'gala-dinner',
      time: '7:30 PM',
      title: 'Grand Fresco Hall Banquet',
      subtitle: 'Tuscan seasonal tasting menu & candlelit toasts beneath gilded ceilings',
    },
    {
      id: 'emerald-ball',
      time: '10:30 PM',
      title: 'Midnight Waltz & Velvet Salon',
      subtitle: 'Espresso martinis, wedding torte & orchestral dancing into the night',
    },
  ],
  dressCodeTitle: 'Imperial Black Tie',
  dressCodeSubtitle:
    'Formal evening silhouettes in deep emerald velvet, antique gold, Tuscan cypress, and classic obsidian black tie. Kindly avoid pure white.',
  stayIntro:
    'Historic Florentine palazzos await along the Arno River just moments from Palazzo Corsini, with private evening cars arranged for our guests.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'four-seasons-florence',
      name: 'Palazzo della Gherardesca',
      distance: '8 min by private car',
      note: 'Restored 15th-century Renaissance palazzo surrounded by walled botanical gardens',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Palazzo+della+Gherardesca,+Florence,+Italy',
    },
    {
      id: 'st-regis-florence',
      name: 'Grand Palazzo Lungarno',
      distance: '4 min walk along the Arno',
      note: 'Gilded frescoed river-view suites steps from the candlelit cloister',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Piazza+Ognissanti,+Florence,+Italy',
    },
  ],
  giftHeadline: 'Your presence in Florence is our most cherished gift.',
  giftNote:
    'If you wish to honor our new chapter, we have prepared an heirloom home & Italian honeymoon fund.',
  giftRegistryLabel: 'Florentine Honeymoon & Home Fund',
  giftRegistryDetails: 'Registry Reference: ELEANOR-SEBASTIAN-2027 · Palazzo Atelier Fund',
};

export const EMERALD_IRIS_TEMPLATE: InvitationTemplateDefinition = {
  id: EMERALD_IRIS_TEMPLATE_ID,
  name: 'Emerald Iris',
  subtitle: 'Imperial Atelier',
  description:
    'A gilded mechanical aperture spirals open over deep emerald velvet to reveal a sculpted porcelain lily card, paired with Florentine botanical art and a spinning iris gift vault.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: EMERALD_IRIS_PALETTE,
  openingVideoUrl: '/assets/templates/emerald-iris/opening.mp4',
  openingPosterUrl: '/assets/templates/emerald-iris/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/emerald-iris/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/emerald-iris/images/emerald_iris_velvet_vault_1796028438479.jpg',
  defaultContent: EMERALD_IRIS_DEFAULT_CONTENT,
};


export const LILAC_LUMIERE_TEMPLATE_ID = 'lilac-lumiere-instant-keepsake';

export const LILAC_LUMIERE_PALETTE = {
  primaryBlush: '#C7B8E6',
  dustyRose: '#8EA48D',
  peach: '#EFE9F7',
  champagneGold: '#8B7BB8',
  lightGold: '#DFD4EC',
  ivory: '#FDFBFE',
  warmCocoa: '#3B2E4D',
  deepRose: '#5B4878',
} as const;

export const LILAC_LUMIERE_ARTWORK_ASSETS = {
  coupleProvence: '/assets/templates/lilac-lumiere/images/lilac_couple_provence_hydrangeas_1796109868126.jpg',
  storyGreenhouse: '/assets/templates/lilac-lumiere/images/lilac_story_sunlit_greenhouse_1796109869887.jpg',
  welcomeWisteria: '/assets/templates/lilac-lumiere/images/lilac_welcome_wisteria_tea_1796109871932.jpg',
  attirePastel: '/assets/templates/lilac-lumiere/images/lilac_attire_garden_pastel_1796109872487.jpg',
  provenceBastide: '/assets/templates/lilac-lumiere/images/lilac_provence_bastide_stay_1796109873025.jpg',
  polaroidGiftCamera: '/assets/templates/lilac-lumiere/images/lilac_polaroid_camera_gift_1796109876254.jpg',
} as const;

export const LILAC_LUMIERE_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'C & O',
  introStanzaOne: 'Captured in sunlit lavender fields\nand blooming hydrangeas in spring,',
  introStanzaTwo: 'we warmly invite you to develop\nthe first chapter of our forever.',
  partnerOne: 'CAMILLE',
  partnerTwo: 'OLIVIER',
  weddingDate: 'Saturday, 15 May 2027',
  weddingIsoDate: '2027-05-15T16:00:00+02:00',
  weddingTime: "Four o'clock in the afternoon",
  venueName: 'Bastide des Lilas',
  venueLocation: 'Gordes, Provence, France',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gordes,+Provence,+France',
  additionalMessage: 'An intimate Provençal afternoon of vows,\nchampagne gardens, and starlit dancing.',
  celebrationDetails: 'GARDEN VOWS · APERITIVO · STARLIT DINNER',
  rsvpDeadline: 'Kindly RSVP by 10 April 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  musicEnabled: true,
  musicTitle: 'Lumière Provençale Piano & Harp',
  musicUrl: '/assets/templates/shared/audio/theme.mp3',
  familiesLineOne: 'Laurent & Céline Delacroix',
  familiesLineTwo: 'Marc & Hélène Beaumont',
  loveStory: [
    {
      id: 'lilac-one',
      chapter: '01',
      year: '2022',
      title: 'A Vintage Camera in Montmartre',
      location: 'Paris, France',
      story:
        'Reaching for the same pastel instant camera at a Sunday flea market sparked a sunlit afternoon of portraits, lilac blossoms, and endless laughter.',
    },
    {
      id: 'lilac-two',
      chapter: '02',
      year: '2024',
      title: 'Spring Beneath the Wisteria',
      location: 'Aix-en-Provence, France',
      story:
        'Slow train rides south, handwritten Polaroid captions tucked into books, and quiet terrace mornings that felt like home from the very first day.',
    },
    {
      id: 'lilac-three',
      chapter: '03',
      year: '2026',
      title: 'One Instant, Forever Developed',
      location: 'Gordes, Provence',
      story:
        'At golden hour beside a stone archway draped in lilac hydrangeas, Olivier snapped one last instant photo—and asked Camille to be his forever.',
    },
  ],
  welcomeEventTitle: 'Wisteria Garden Aperitivo',
  welcomeEventVenue: 'The Lavender Pergola Terrace',
  welcomeEventDate: 'Friday, 14 May 2027 · 5:30 PM',
  welcomeEventNote: 'Chilled rosé, acoustic guitar & Provençal botanical canapés',
  timeline: [
    {
      id: 'lilac-arrival',
      time: '3:30 PM',
      title: 'Courtyard Welcome & Refreshments',
      subtitle: 'Lavender lemonade & vintage champagne beneath the stone arch',
    },
    {
      id: 'lilac-ceremony',
      time: '4:00 PM',
      title: 'Hydrangea Meadow Vows',
      subtitle: 'Sunlit outdoor ceremony framed by wisteria and drifting petals',
    },
    {
      id: 'lilac-cocktail',
      time: '5:15 PM',
      title: 'Instant Film Cocktail Hour',
      subtitle: 'Live acoustic jazz, Polaroid guestbook portraits & garden bites',
    },
    {
      id: 'lilac-dinner',
      time: '7:00 PM',
      title: 'Long-Table Provençal Feast',
      subtitle: 'Seasonal French countryside dinner beneath warm fairy lights',
    },
    {
      id: 'lilac-dance',
      time: '10:00 PM',
      title: 'First Dance & Midnight Sparklers',
      subtitle: 'Choux tower, espresso martinis & dancing under the stars',
    },
  ],
  dressCodeTitle: 'Provençal Garden Pastel',
  dressCodeSubtitle:
    'Airy formal attire in wisteria lilac, pearl mist, hydrangea blue, eucalyptus sage, and plum velvet. Kindly avoid pure white.',
  stayIntro:
    'Charming stone bastides and hillside retreats surround Gordes, with private evening shuttles arranged between the residences and Bastide des Lilas.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'airelles-gordes',
      name: 'La Bastide de Gordes',
      distance: '6 min by private shuttle',
      note: 'Sunlit hilltop sanctuary overlooking terraced olive groves and the Luberon valley',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La+Bastide+de+Gordes,+France',
    },
    {
      id: 'capelongue-bonnieux',
      name: 'Domaine de Capelongue',
      distance: '14 min through lavender hills',
      note: 'Restored Provençal estate with fragrant herb gardens and tranquil stone suites',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Capelongue,+Bonnieux,+France',
    },
  ],
  giftHeadline: 'Your presence in Provence is our most treasured keepsake.',
  giftNote:
    'If you wish to add a memory to our next chapter, tap the vintage Polaroid camera below to print our keepsake fund note.',
  giftRegistryLabel: 'Provençal Home & Honeymoon Fund',
  giftRegistryDetails: 'Registry Reference: CAMILLE-OLIVIER-2027 · Lumière Keepsake Fund',
};

export const LILAC_LUMIERE_TEMPLATE: InvitationTemplateDefinition = {
  id: LILAC_LUMIERE_TEMPLATE_ID,
  name: 'Lilac Lumière',
  subtitle: 'Instant Keepsake',
  description:
    'A pastel lavender vintage instant camera prints a developing watercolor hydrangea keepsake card, paired with analog film prints, a 3D Polaroid story stack, and an interactive ejecting camera gift reveal.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: LILAC_LUMIERE_PALETTE,
  openingVideoUrl: '/assets/templates/lilac-lumiere/opening.mp4',
  openingPosterUrl: '/assets/templates/lilac-lumiere/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/lilac-lumiere/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/lilac-lumiere/images/lilac_polaroid_camera_gift_1796109876254.jpg',
  defaultContent: LILAC_LUMIERE_DEFAULT_CONTENT,
};

export const DOVE_DISPATCH_TEMPLATE_ID = 'dove-dispatch-marble-atelier';

export const DOVE_DISPATCH_PALETTE = {
  primaryBlush: '#FAF6EE',
  dustyRose: '#4A6648',
  peach: '#E3B88C',
  champagneGold: '#C4963F',
  lightGold: '#E9C97B',
  ivory: '#FFFDF8',
  warmCocoa: '#2D2820',
  deepRose: '#355138',
} as const;

export const DOVE_DISPATCH_ARTWORK_ASSETS = {
  coupleTerrace: '/assets/templates/dove-dispatch/images/dove_couple_amalfi_terrace_1796118933222.jpg',
  storyPergola: '/assets/templates/dove-dispatch/images/dove_story_coastal_pergola_1796118936463.jpg',
  welcomeAperitivo: '/assets/templates/dove-dispatch/images/dove_welcome_cliffside_aperitivo_1796118938231.jpg',
  attireLinen: '/assets/templates/dove-dispatch/images/dove_attire_amalfi_linen_1796118940043.jpg',
  ravelloStay: '/assets/templates/dove-dispatch/images/dove_ravello_villa_stay_1796118939337.jpg',
  waxSealGiftEnvelope: '/assets/templates/dove-dispatch/images/dove_wax_seal_gift_envelope_1796118940486.jpg',
} as const;

export const DOVE_DISPATCH_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'I & L',
  introStanzaOne: 'Carried on sunlit coastal winds\nand sealed in golden olive wax,',
  introStanzaTwo: 'we joyfully invite you to witness\nthe beginning of our forever.',
  partnerOne: 'ISABELLA',
  partnerTwo: 'LORENZO',
  weddingDate: 'Saturday, 12 June 2027',
  weddingIsoDate: '2027-06-12T17:00:00+02:00',
  weddingTime: "Five o'clock in the afternoon",
  venueName: 'Villa Cimbrone',
  venueLocation: 'Ravello, Amalfi Coast, Italy',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Villa+Cimbrone,+Ravello,+Italy',
  additionalMessage: 'A golden-hour coastal evening of vows,\nmarble colonnades, and starlit celebration.',
  celebrationDetails: 'TERRACE VOWS · SUNSET APERITIVO · STARLIT BANQUET',
  rsvpDeadline: 'Kindly RSVP by 10 May 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  musicEnabled: true,
  musicTitle: 'Ravello Sunset Harp & Strings',
  musicUrl: '/assets/templates/shared/audio/theme.mp3',
  familiesLineOne: 'Marco & Chiara Visconti',
  familiesLineTwo: 'Antonio & Lucia Ferretti',
  loveStory: [
    {
      id: 'dove-one',
      chapter: '01',
      year: '2021',
      title: 'A Handwritten Postcard in Capri',
      location: 'Capri, Italy',
      story:
        'Exchanging sea-breeze sketches at a tiny cliffside café turned a single afternoon ferry stop into an unforgettable summer along the coast.',
    },
    {
      id: 'dove-two',
      chapter: '02',
      year: '2024',
      title: 'Letters Across the Piazzas',
      location: 'Rome, Italy',
      story:
        'Sunday walks beneath cypress avenues, espresso at sunlit marble fountains, and wax-sealed notes tucked inside coat pockets sealed our hearts.',
    },
    {
      id: 'dove-three',
      chapter: '03',
      year: '2026',
      title: 'Above the Terrace of Infinity',
      location: 'Ravello, Italy',
      story:
        'As amber twilight washed over the Amalfi cliffs and white doves glided overhead, Lorenzo knelt beside the marble balustrade—and Isabella said yes.',
    },
  ],
  welcomeEventTitle: 'Cliffside Lemon Grove Aperitivo',
  welcomeEventVenue: 'The Belvedere Loggia',
  welcomeEventDate: 'Friday, 11 June 2027 · 6:00 PM',
  welcomeEventNote: 'Chilled Franciacorta, mandolin duet & Amalfi sunset antipasti',
  timeline: [
    {
      id: 'dove-arrival',
      time: '4:30 PM',
      title: 'Marble Cloister Welcome',
      subtitle: 'Amalfi citrus spritz & chilled prosecco along the cypress walk',
    },
    {
      id: 'dove-ceremony',
      time: '5:00 PM',
      title: 'Terrace of Infinity Vows',
      subtitle: 'Golden-hour ceremony framed by Carrara marble and coastal horizons',
    },
    {
      id: 'dove-cocktail',
      time: '6:15 PM',
      title: 'Sunset Rose Garden Cocktail Hour',
      subtitle: 'Live acoustic strings, seasonal bites & cliffside twilight portraits',
    },
    {
      id: 'dove-dinner',
      time: '7:45 PM',
      title: 'Candlelit Cloister Banquet',
      subtitle: 'Four-course coastal Italian dinner & heartfelt toasts beneath olive lanterns',
    },
    {
      id: 'dove-dance',
      time: '10:30 PM',
      title: 'First Dance & Starlit Celebration',
      subtitle: 'Millefoglie wedding cake, limoncello & dancing above the sea',
    },
  ],
  dressCodeTitle: 'Mediterranean Formal',
  dressCodeSubtitle:
    'Sunlit coastal elegance in olive laurel, honey gold, Carrara ivory, sunset apricot, and deep cypress. Kindly avoid pure white.',
  stayIntro:
    'Historic cliffside villas welcome our guests throughout Ravello, with private evening cars connecting each residence to Villa Cimbrone.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'belmond-caruso',
      name: 'Hotel Caruso Ravello',
      distance: '6 min stroll along the cliff path',
      note: '11th-century limestone palace with terraced rose gardens and infinity views over the sea',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Belmond+Hotel+Caruso,+Ravello,+Italy',
    },
    {
      id: 'palazzo-avino',
      name: 'Palazzo Avino',
      distance: '8 min walk through the piazza',
      note: 'Restored 12th-century noble villa renowned for its sunset terraces and coastal hospitality',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Palazzo+Avino,+Ravello,+Italy',
    },
  ],
  giftHeadline: 'Your presence on the Amalfi Coast is our greatest blessing.',
  giftNote:
    'Should you wish to send a token of love, break the golden wax seal below to open our coastal honeymoon dispatch.',
  giftRegistryLabel: 'Amalfi Honeymoon & Home Registry',
  giftRegistryDetails: 'Registry Reference: ISABELLA-LORENZO-2027 · Ravello Keepsake Fund',
};

export const DOVE_DISPATCH_TEMPLATE: InvitationTemplateDefinition = {
  id: DOVE_DISPATCH_TEMPLATE_ID,
  name: 'Dove Dispatch',
  subtitle: 'Marble & Wax Atelier',
  description:
    'A soaring white dove delivers an embossed, emerald-ribboned wedding envelope onto a Carrara marble pedestal, unveiling Ravello marble tablets, wax-sealed love story dispatches, and an interactive unsealing wax gift letter.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: DOVE_DISPATCH_PALETTE,
  openingVideoUrl: '/assets/templates/dove-dispatch/opening.mp4',
  openingPosterUrl: '/assets/templates/dove-dispatch/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/dove-dispatch/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/dove-dispatch/images/dove_wax_seal_gift_envelope_1796118940486.jpg',
  defaultContent: DOVE_DISPATCH_DEFAULT_CONTENT,
};

export const VELVET_SOLITAIRE_TEMPLATE_ID = 'velvet-solitaire-diamond-atelier';

export const VELVET_SOLITAIRE_PALETTE = {
  primaryBlush: '#9E6B7B',
  dustyRose: '#5C3847',
  peach: '#C8DBF0',
  champagneGold: '#8F9BB0',
  lightGold: '#E6ECF5',
  ivory: '#FAFBFD',
  warmCocoa: '#242B3A',
  deepRose: '#6F8FB3',
} as const;

export const VELVET_SOLITAIRE_ARTWORK_ASSETS = {
  coupleRiviera: '/assets/templates/velvet-solitaire/images/velvet_couple_riviera_balcony_1796192488819.jpg',
  storyPlaceVendome: '/assets/templates/velvet-solitaire/images/velvet_story_place_vendome_1796192310675.jpg',
  welcomeFountain: '/assets/templates/velvet-solitaire/images/velvet_welcome_fountain_soiree_1796192311337.jpg',
  attireCouture: '/assets/templates/velvet-solitaire/images/velvet_attire_haute_couture_1796192314197.jpg',
  rivieraPalaceStay: '/assets/templates/velvet-solitaire/images/velvet_riviera_palace_stay_1796192313052.jpg',
  velvetRingBoxGift: '/assets/templates/velvet-solitaire/images/velvet_ring_box_keepsake_1796192316671.jpg',
} as const;

export const VELVET_SOLITAIRE_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'A & H',
  introStanzaOne: 'Born in soft prismatic light\nand sealed in a rose-velvet promise,',
  introStanzaTwo: 'we joyfully invite you to witness\nthe brilliance of our forever.',
  partnerOne: 'AUDREY',
  partnerTwo: 'HENRI',
  weddingDate: 'Saturday, 17 April 2027',
  weddingIsoDate: '2027-04-17T16:30:00+02:00',
  weddingTime: 'Four-thirty in the afternoon',
  venueName: 'Villa Ephrussi de Rothschild',
  venueLocation: 'Saint-Jean-Cap-Ferrat, French Riviera',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Villa+Ephrussi+de+Rothschild,+Saint-Jean-Cap-Ferrat,+France',
  additionalMessage:
    'An enchanting Riviera evening of vows,\npearl fountains, and starlit dancing.',
  celebrationDetails: 'GARDEN VOWS · FOUNTAIN COCKTAILS · GRAND GALA',
  rsvpDeadline: 'Kindly RSVP by 15 March 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  musicEnabled: true,
  musicTitle: 'Cap-Ferrat Pearl Harp & Strings',
  musicUrl: '/assets/templates/shared/audio/theme.mp3',
  familiesLineOne: 'Richard & Colette Montgomery',
  familiesLineTwo: 'Philippe & Élodie Delorme',
  loveStory: [
    {
      id: 'solitaire-one',
      chapter: '01',
      year: '2022',
      title: 'Twilight Under Place Vendôme Arches',
      location: 'Paris, France',
      story:
        'A sudden spring shower beneath glowing Parisian limestone arcades brought two strangers under the same awning, admiring crystal window reflections over warm macarons.',
    },
    {
      id: 'solitaire-two',
      chapter: '02',
      year: '2024',
      title: 'Sea Breeze Along the Côte d’Azur',
      location: 'Antibes & Nice, France',
      story:
        'Long mornings sketching sailboat horizons, twilight walks beside shimmering reflecting pools, and effortless laughter made every shoreline feel like home.',
    },
    {
      id: 'solitaire-three',
      chapter: '03',
      year: '2026',
      title: 'The Rose-Velvet Clasp',
      location: 'Saint-Jean-Cap-Ferrat, France',
      story:
        'As pale pink dusk settled over the musical fountains, Henri unclasped a dusty-rose velvet ring box—and Audrey smiled yes beneath the blooming blossoms.',
    },
  ],
  welcomeEventTitle: 'Twilight Fountain Soirée',
  welcomeEventVenue: 'The French Reflecting Gardens',
  welcomeEventDate: 'Friday, 16 April 2027 · 6:00 PM',
  welcomeEventNote: 'Vintage champagne coupes, solo harpist & Riviera coastal canapés',
  timeline: [
    {
      id: 'solitaire-arrival',
      time: '4:00 PM',
      title: 'Rose-Marble Terrace Arrival',
      subtitle: 'Chilled blanc de blancs & string trio overlooking the Mediterranean',
    },
    {
      id: 'solitaire-ceremony',
      time: '4:30 PM',
      title: 'Temple of Love Vows Ceremony',
      subtitle: 'Sunlit ceremony framed by manicured French fountains and sea breezes',
    },
    {
      id: 'solitaire-cocktail',
      time: '5:45 PM',
      title: 'Musical Fountain Cocktail Hour',
      subtitle: 'Artisanal Riviera bites, live chamber strings & pastel sunset portraits',
    },
    {
      id: 'solitaire-dinner',
      time: '7:30 PM',
      title: 'Grand Salon Candlelit Banquet',
      subtitle: 'Four-course French seasonal tasting menu beneath crystal chandeliers',
    },
    {
      id: 'solitaire-dance',
      time: '10:15 PM',
      title: 'First Dance & Starlit Riviera Finale',
      subtitle: 'Champagne tower, French patisserie & dancing under the coastal stars',
    },
  ],
  dressCodeTitle: 'Riviera Haute Formal',
  dressCodeSubtitle:
    'Refined spring eveningwear in dusty-rose velvet, glacier silk, pearl ivory, French periwinkle, and midnight sapphire. Kindly avoid pure white.',
  stayIntro:
    'Iconic Belle Époque coastal palaces welcome our guests around Saint-Jean-Cap-Ferrat, with private evening cars connecting each stay to Villa Ephrussi.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'grand-hotel-cap-ferrat',
      name: 'Grand-Hôtel du Cap-Ferrat',
      distance: '7 min by private Riviera car',
      note: 'Legendary white seaside palace surrounded by pine groves and panoramic sea terraces',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Grand-Hotel+du+Cap-Ferrat,+France',
    },
    {
      id: 'royal-riviera',
      name: 'Hotel Royal-Riviera',
      distance: '4 min along the peninsula',
      note: 'Intimate neo-Hellenic coastal retreat overlooking the tranquil Bay of Fourmis',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Hotel+Royal-Riviera,+Saint-Jean-Cap-Ferrat,+France',
    },
  ],
  giftHeadline: 'Your presence on the French Riviera is our most radiant gift.',
  giftNote:
    'If you wish to share a lasting keepsake, tap the silver filigree clasp below to open our dusty-rose velvet registry box.',
  giftRegistryLabel: 'Riviera Honeymoon & Heirloom Registry',
  giftRegistryDetails: 'Registry Reference: AUDREY-HENRI-2027 · Solitaire Keepsake Fund',
};

export const VELVET_SOLITAIRE_TEMPLATE: InvitationTemplateDefinition = {
  id: VELVET_SOLITAIRE_TEMPLATE_ID,
  name: 'Velvet Solitaire',
  subtitle: 'Diamond & Pearl Atelier',
  description:
    'A dusty-rose velvet ring box unclasps over glacier-blue silk to unveil a floating solitaire diamond ring, freshwater pearls, faceted crystal countdowns, a velvet ring-tray story, and an interactive 3D hinged velvet gift box.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: VELVET_SOLITAIRE_PALETTE,
  openingVideoUrl: '/assets/templates/velvet-solitaire/opening.mp4',
  openingPosterUrl: '/assets/templates/velvet-solitaire/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/velvet-solitaire/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/aqua-bloom/images/reference-artwork.png',
  defaultContent: VELVET_SOLITAIRE_DEFAULT_CONTENT,
};

export const AQUA_BLOOM_TEMPLATE_ID = 'aqua-bloom-watercolour-atelier';

export const AQUA_BLOOM_PALETTE = {
  primaryBlush: '#67B7B6',
  dustyRose: '#E48A78',
  peach: '#F7D3C7',
  champagneGold: '#4F9697',
  lightGold: '#CBE8E7',
  ivory: '#FAFDFC',
  warmCocoa: '#163C40',
  deepRose: '#226368',
} as const;

export const AQUA_BLOOM_ARTWORK_ASSETS = {
  couplePavilion: '/assets/templates/aqua-bloom/images/aqua_couple_lotus_pavilion_1796197711125.jpg',
  storyWaterGarden: '/assets/templates/aqua-bloom/images/aqua_story_water_garden_1796197712148.jpg',
  welcomeLanternLagoon: '/assets/templates/aqua-bloom/images/aqua_welcome_lantern_lagoon_1796197711959.jpg',
  attireFluidSilk: '/assets/templates/aqua-bloom/images/aqua_attire_fluid_silk_1796197713902.jpg',
  baliSanctuaryStay: '/assets/templates/aqua-bloom/images/aqua_bali_sanctuary_stay_1796197713903.jpg',
  crystalLotusBowl: '/assets/templates/aqua-bloom/images/aqua_crystal_lotus_bowl_1796197717944.jpg',
} as const;

export const AQUA_BLOOM_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'M & L',
  introStanzaOne: 'From a single tranquil droplet\nto ripples of watercolour grace,',
  introStanzaTwo: 'we joyfully invite you to celebrate\nthe blooming of our forever.',
  partnerOne: 'MAYA',
  partnerTwo: 'LIAM',
  weddingDate: 'Saturday, 14 August 2027',
  weddingIsoDate: '2027-08-14T16:30:00+08:00',
  weddingTime: 'Four-thirty in the afternoon',
  venueName: 'The Lotus Water Pavilion',
  venueLocation: 'Ubud, Bali, Indonesia',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ubud,+Bali,+Indonesia',
  additionalMessage:
    'A serene tropical evening of vows,\nfloating lanterns, and timeless celebration.',
  celebrationDetails: 'WATER PAVILION VOWS · LAGOON COCKTAILS · LANTERN FEAST',
  rsvpDeadline: 'Kindly RSVP by 10 July 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  musicEnabled: true,
  musicTitle: 'Ubud Water Harp & Flute Suite',
  musicUrl: '/assets/templates/shared/audio/theme.mp3',
  familiesLineOne: 'Daniel & Mei-Ling Sato',
  familiesLineTwo: 'Jonathan & Claire Mercer',
  loveStory: [
    {
      id: 'aqua-one',
      chapter: '01',
      year: '2022',
      title: 'Stepping Stones in Morning Mist',
      location: 'Kyoto, Japan',
      story:
        'Crossing a quiet temple lotus pond after a summer shower, we paused on opposite stones to watch the ripples meet—and walked the rest of the garden side by side.',
    },
    {
      id: 'aqua-two',
      chapter: '02',
      year: '2024',
      title: 'Watercolours by the Coast',
      location: 'Byron Bay, Australia',
      story:
        'Unhurried mornings painting seafoam skies, salty breezes on sunlit verandas, and effortless conversations that turned every journey into home.',
    },
    {
      id: 'aqua-three',
      chapter: '03',
      year: '2026',
      title: 'Lanterns Over the Lotus Pool',
      location: 'Ubud, Bali',
      story:
        'As glowing white lanterns drifted across the still turquoise reflecting pond at twilight, Liam asked Maya to begin forever—and the whole garden bloomed.',
    },
  ],
  welcomeEventTitle: 'Floating Lantern Evening',
  welcomeEventVenue: 'The Turquoise Reflecting Lagoon',
  welcomeEventDate: 'Friday, 13 August 2027 · 6:00 PM',
  welcomeEventNote: 'Chilled champagne, acoustic harp & tropical twilight canapés',
  timeline: [
    {
      id: 'aqua-arrival',
      time: '4:00 PM',
      title: 'Lotus Garden Welcome',
      subtitle: 'Chilled botanical infusions & acoustic strings along the lily walk',
    },
    {
      id: 'aqua-ceremony',
      time: '4:30 PM',
      title: 'Floating Water Pavilion Vows',
      subtitle: 'Intimate ceremony surrounded by tranquil celadon ponds and coral blooms',
    },
    {
      id: 'aqua-cocktail',
      time: '5:45 PM',
      title: 'Twilight Lagoon Cocktails',
      subtitle: 'Handcrafted tropical aperitifs, sunset portraits & floating candle release',
    },
    {
      id: 'aqua-dinner',
      time: '7:15 PM',
      title: 'Candlelit Water-Garden Feast',
      subtitle: 'Four-course island tasting dinner beneath glowing porcelain lanterns',
    },
    {
      id: 'aqua-dance',
      time: '9:45 PM',
      title: 'First Dance & Starlit Celebration',
      subtitle: 'Live band, signature botanical cocktails & dancing beside the water',
    },
  ],
  dressCodeTitle: 'Watercolour Resort Formal',
  dressCodeSubtitle:
    'Airy formal silhouettes in seafoam celadon, coral lotus, porcelain dew, blush petal, and deep lagoon teal. Kindly avoid pure white.',
  stayIntro:
    'Tranquil water-garden sanctuaries and hillside villas welcome our guests throughout Ubud, with private evening cars arranged between each stay and The Lotus Water Pavilion.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'amandari-ubud',
      name: 'Amandari Ayung Sanctuary',
      distance: '8 min through terraced palms',
      note: 'Serene walled stone suites perched above the emerald river gorge and lotus ponds',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Amandari,+Ubud,+Bali',
    },
    {
      id: 'mandapa-ubud',
      name: 'Mandapa Riverside Reserve',
      distance: '6 min by private sanctuary car',
      note: 'Intimate riverside villas surrounded by tranquil reflecting pools and misty hills',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Mandapa,+Ubud,+Bali',
    },
  ],
  giftHeadline: 'Your presence in Bali is the greatest blessing we could ask for.',
  giftNote:
    'Should you wish to share a token of love, tap the floating crystal dewdrop below to bloom our honeymoon & home sanctuary registry.',
  giftRegistryLabel: 'Island Honeymoon & Home Sanctuary Fund',
  giftRegistryDetails: 'Registry Reference: MAYA-LIAM-2027 · Aqua Bloom Keepsake Fund',
};

export const AQUA_BLOOM_TEMPLATE: InvitationTemplateDefinition = {
  id: AQUA_BLOOM_TEMPLATE_ID,
  name: 'Aqua Bloom',
  subtitle: 'Watercolour & Ripple Atelier',
  description:
    'A crystal water droplet ripples into swirling turquoise and coral watercolour ink that crystallizes into a scalloped lotus invitation, paired with 3D floating water-orb countdowns, a stepping-stone story pond, ink-drop dress swatches, and a 3D multi-petal blooming lotus gift reveal.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: AQUA_BLOOM_PALETTE,
  openingVideoUrl: '/assets/templates/aqua-bloom/opening.mp4',
  openingPosterUrl: '/assets/templates/aqua-bloom/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/aqua-bloom/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/aqua-bloom/images/reference-artwork.png',
  defaultContent: AQUA_BLOOM_DEFAULT_CONTENT,
};


export const TEMPLATE_REGISTRY: readonly InvitationTemplateDefinition[] = [
  AQUA_BLOOM_TEMPLATE,
  VELVET_SOLITAIRE_TEMPLATE,
  GILDED_KEEPSAKE_TEMPLATE,
  PETAL_ATELIER_TEMPLATE,
  EMERALD_IRIS_TEMPLATE,
  DOVE_DISPATCH_TEMPLATE,
  LILAC_LUMIERE_TEMPLATE,
];

export function getTemplateById(id: string): InvitationTemplateDefinition {
  return (
    TEMPLATE_REGISTRY.find((template) => template.id === id) ?? DOVE_DISPATCH_TEMPLATE
  );
}

export function buildMapsUrl(venueName: string, venueLocation: string, customUrl?: string): string {
  const trimmedCustom = customUrl?.trim();
  if (trimmedCustom && /^https?:\/\//i.test(trimmedCustom)) {
    return trimmedCustom;
  }
  const query = [venueName.trim(), venueLocation.trim()].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    query || 'Villa Balbiano, Lake Como, Italy',
  )}`;
}
