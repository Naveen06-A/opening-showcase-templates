import type { InvitationContent, InvitationTemplateDefinition } from '../types/invitation';
import { createDefaultRsvpConfig } from './templateTheme';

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
  musicUrl: '/assets/petal-atelier-theme.mp3',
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
  openingPosterUrl: '/assets/templates/petal-atelier/poster.jpg?v=2',
  finalBloomFrameUrl: '/assets/templates/petal-atelier/final-frame.jpg?v=2',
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
  musicUrl: '/assets/petal-atelier-theme.mp3',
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
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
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
  musicUrl: '/assets/petal-atelier-theme.mp3',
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
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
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
  musicUrl: '/assets/petal-atelier-theme.mp3',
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
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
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
  musicUrl: '/assets/petal-atelier-theme.mp3',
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
  finalBloomFrameUrl: '/assets/dove-dispatch-card-full.jpg',
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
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
  musicUrl: '/assets/petal-atelier-theme.mp3',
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
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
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
  musicUrl: '/assets/petal-atelier-theme.mp3',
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
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
  defaultContent: AQUA_BLOOM_DEFAULT_CONTENT,
};

export const CHATEAU_GATES_TEMPLATE_ID = 'chateau-gates-estate-manor';

export const CHATEAU_GATES_PALETTE = {
  primaryBlush: '#DDE5DC',
  dustyRose: '#5F8470',
  peach: '#F1DDD7',
  champagneGold: '#B89552',
  lightGold: '#E8D5A8',
  ivory: '#FAFBF7',
  warmCocoa: '#24382E',
  deepRose: '#3E604E',
} as const;

export const CHATEAU_GATES_ARTWORK_ASSETS = {
  coupleFountain: '/assets/templates/chateau-gates/images/chateau_couple_fountain_1796360417862.jpg',
  gardenBanquet: '/assets/templates/chateau-gates/images/chateau_garden_banquet_1796360419875.jpg',
} as const;

export const CHATEAU_GATES_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'C & A',
  introStanzaOne: 'Beyond wrought-iron estate gates\nand sunlit fountain courtyards,',
  introStanzaTwo: 'we warmly invite you to gather\nand celebrate our forever.',
  partnerOne: 'CHARLOTTE',
  partnerTwo: 'ALEXANDER',
  weddingDate: 'Saturday, 26 June 2027',
  weddingIsoDate: '2027-06-26T16:30:00+02:00',
  weddingTime: 'Four-thirty in the afternoon',
  venueName: 'Château de Vaux-le-Vicomte',
  venueLocation: 'Maincy, France',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chateau+de+Vaux-le-Vicomte,+France',
  additionalMessage: 'A serene manor evening of garden vows,\nfountain twilight, and candlelit celebration.',
  celebrationDetails: 'ESTATE VOWS · FOUNTAIN APERITIVO · MANOR BANQUET',
  rsvpDeadline: 'Kindly RSVP by 20 May 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createDefaultRsvpConfig(),
  musicEnabled: true,
  musicTitle: 'Château Garden Chamber Harp',
  musicUrl: '/assets/petal-atelier-theme.mp3',
  familiesLineOne: 'Richard & Catherine Beaumont',
  familiesLineTwo: 'Charles & Elizabeth Sinclair',
  loveStory: [
    {
      id: 'chateau-one',
      chapter: '01',
      year: '2022',
      title: 'Morning Walk Through the Parterre',
      location: 'Loire Valley, France',
      story:
        'Pausing beside a limestone balustrade to admire blooming white lilies turned a quiet spring stroll into hours of laughter and shared daydreams.',
    },
    {
      id: 'chateau-two',
      chapter: '02',
      year: '2024',
      title: 'Candlelit Conservatory Autumn',
      location: 'Paris, France',
      story:
        'Crisp evenings filled with chamber strings, handwritten letters folded into linen envelopes, and the calm joy of knowing our paths belonged together.',
    },
    {
      id: 'chateau-three',
      chapter: '03',
      year: '2026',
      title: 'Where the Iron Gates Open',
      location: 'Maincy, France',
      story:
        'As golden twilight settled over the grand reflecting fountain and garden roses, Alexander knelt beside the stone steps—and Charlotte smiled yes.',
    },
  ],
  welcomeEventTitle: 'Fountain Terrace Aperitivo',
  welcomeEventVenue: 'The Limestone Parterre Gardens',
  welcomeEventDate: 'Friday, 25 June 2027 · 6:00 PM',
  welcomeEventNote: 'Chilled French champagne, string trio & twilight garden canapés',
  timeline: [
    {
      id: 'chateau-arrival',
      time: '4:00 PM',
      title: 'Grand Gate & Courtyard Arrival',
      subtitle: 'Welcome refreshments along the manicured cypress drive',
    },
    {
      id: 'chateau-ceremony',
      time: '4:30 PM',
      title: 'Lily Parterre Vows Ceremony',
      subtitle: 'Intimate manor garden ceremony beside the limestone fountain',
    },
    {
      id: 'chateau-cocktail',
      time: '5:45 PM',
      title: 'Rose Garden Cocktail Promenade',
      subtitle: 'Handcrafted botanical aperitifs & acoustic quartet on the terrace',
    },
    {
      id: 'chateau-dinner',
      time: '7:30 PM',
      title: 'Candlelit Manor Lawn Banquet',
      subtitle: 'Seasonal four-course French dinner beneath lantern-lit arches',
    },
    {
      id: 'chateau-dance',
      time: '10:30 PM',
      title: 'First Dance & Starlit Finale',
      subtitle: 'Champagne tower, live orchestra & dancing until midnight',
    },
  ],
  dressCodeTitle: 'Château Garden Formal',
  dressCodeSubtitle:
    'Refined summer formalwear in celadon sage, pale limestone, blush rose, antique brass, and deep forest green. Kindly avoid pure white.',
  stayIntro:
    'Gracious countryside estates and boutique manor hotels welcome our guests near Vaux-le-Vicomte, with private evening cars arranged to and from the gates.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'chateau-fontainebleau-stay',
      name: 'Hôtel Napoléon Fontainebleau',
      distance: '14 min by estate car',
      note: 'Restored historic residence with tranquil walled courtyard gardens and spa',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Napoleon+Fontainebleau,+France',
    },
    {
      id: 'manoir-beauchamp',
      name: 'La Demeure du Parc',
      distance: '12 min through woodland lanes',
      note: 'Sunlit limestone suites nestled beside stately parkland and rose terraces',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La+Demeure+du+Parc,+Fontainebleau,+France',
    },
  ],
  giftHeadline: 'Your presence at our estate celebration is the greatest gift of all.',
  giftNote:
    'If you wish to share a token of love, swing open our gilded wrought-iron estate gates below to view our honeymoon & home registry.',
  giftRegistryLabel: 'Manor Honeymoon & Home Fund',
  giftRegistryDetails: 'Registry Reference: CHARLOTTE-ALEXANDER-2027 · Château Keepsake Fund',
};

export const CHATEAU_GATES_TEMPLATE: InvitationTemplateDefinition = {
  id: CHATEAU_GATES_TEMPLATE_ID,
  name: 'Château Gates',
  subtitle: 'Grand Estate & Lily Manor',
  description:
    'Wrought-iron chateau gates swing open toward a sunlit fountain estate before blooming into a sage-bordered white lily stationery card, paired with 3D limestone sundial countdowns, estate garden pavilions, and interactive opening 3D iron gift gates.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: CHATEAU_GATES_PALETTE,
  openingVideoUrl: '/assets/templates/chateau-gates/opening.mp4',
  openingPosterUrl: '/assets/templates/chateau-gates/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/chateau-gates/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/chateau-gates/final-frame.jpg',
  defaultContent: CHATEAU_GATES_DEFAULT_CONTENT,
};

export const HARMONIA_SONATA_TEMPLATE_ID = 'harmonia-sonata-music-box';

export const HARMONIA_SONATA_PALETTE = {
  primaryBlush: '#F5DFC9',
  dustyRose: '#C64728',
  peach: '#F6E5D4',
  champagneGold: '#C89242',
  lightGold: '#F4D89D',
  ivory: '#FFFDF8',
  warmCocoa: '#472518',
  deepRose: '#A63A1F',
} as const;

export const HARMONIA_SONATA_ARTWORK_ASSETS = {
  couplePalazzo: '/assets/templates/harmonia-sonata/images/harmonia_couple_palazzo_1796360419958.jpg',
  florenceCourtyard: '/assets/templates/harmonia-sonata/images/harmonia_florence_courtyard_1796360421105.jpg',
} as const;

export const HARMONIA_SONATA_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'G & A',
  introStanzaOne: 'As a porcelain music box turns\nand golden harp strings awaken,',
  introStanzaTwo: 'we joyfully invite you to celebrate\nthe sweet symphony of our forever.',
  partnerOne: 'GIULIA',
  partnerTwo: 'ALESSANDRO',
  weddingDate: 'Saturday, 25 September 2027',
  weddingIsoDate: '2027-09-25T17:00:00+02:00',
  weddingTime: "Five o'clock in the evening",
  venueName: 'Villa La Pietra',
  venueLocation: 'Florence, Tuscany, Italy',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Villa+La+Pietra,+Florence,+Italy',
  additionalMessage: 'A golden Tuscan evening of music,\ncandlelit recitals, and timeless love.',
  celebrationDetails: 'CONCERT VOWS · LOGGIA APERITIVO · SYMPHONY BANQUET',
  rsvpDeadline: 'Kindly RSVP by 20 August 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createDefaultRsvpConfig(),
  musicEnabled: true,
  musicTitle: 'Harmonia Porcelain Harp Sonata',
  musicUrl: '/assets/petal-atelier-theme.mp3',
  familiesLineOne: 'Lorenzo & Beatrice Conti',
  familiesLineTwo: 'Matteo & Elena Rinaldi',
  loveStory: [
    {
      id: 'harmonia-one',
      chapter: '01',
      year: '2022',
      title: 'Prelude at the Chamber Recital',
      location: 'Florence, Italy',
      story:
        'Seated side by side beneath painted ceiling frescoes during an autumn harp recital, we exchanged a quiet smile at the encore that never truly ended.',
    },
    {
      id: 'harmonia-two',
      chapter: '02',
      year: '2024',
      title: 'Intermezzo Among Golden Hills',
      location: 'Val d’Orcia, Tuscany',
      story:
        'Warm amber sunsets, handwritten sheet-music postcards, and unhurried dinners beneath crimson autumn lilies filled every season with harmony.',
    },
    {
      id: 'harmonia-three',
      chapter: '03',
      year: '2026',
      title: 'The Porcelain Music Box',
      location: 'Florence, Italy',
      story:
        'In a sunlit terracotta courtyard at twilight, Alessandro wound a hand-painted floral porcelain music box—and as the melody rose, Giulia said yes.',
    },
  ],
  welcomeEventTitle: 'Twilight Harp & Aperitivo Recital',
  welcomeEventVenue: 'The Terracotta Loggia',
  welcomeEventDate: 'Friday, 24 September 2027 · 6:30 PM',
  welcomeEventNote: 'Vintage Tuscan sparkling wine, solo golden harp & artisanal bites',
  timeline: [
    {
      id: 'harmonia-arrival',
      time: '4:30 PM',
      title: 'Overture & Courtyard Welcome',
      subtitle: 'Chilled aperitivo accompanied by live chamber strings',
    },
    {
      id: 'harmonia-ceremony',
      time: '5:00 PM',
      title: 'First Movement: Garden Vows',
      subtitle: 'Golden-hour ceremony framed by amber lilies and Florentine cypresses',
    },
    {
      id: 'harmonia-cocktail',
      time: '6:15 PM',
      title: 'Intermezzo Terrace Cocktails',
      subtitle: 'Seasonal Tuscan delicacies & sunlit palazzo portraits',
    },
    {
      id: 'harmonia-dinner',
      time: '7:45 PM',
      title: 'Candlelit Courtyard Banquet',
      subtitle: 'Four-course Florentine tasting feast & heartfelt toasts',
    },
    {
      id: 'harmonia-dance',
      time: '10:30 PM',
      title: 'Grand Finale Waltz & Encore',
      subtitle: 'Millefoglie wedding cake, espresso martinis & midnight dancing',
    },
  ],
  dressCodeTitle: 'Florentine Sonata Formal',
  dressCodeSubtitle:
    'Warm autumn elegance in burnished gold, crimson lily, silk champagne, amber terracotta, and velvet espresso. Kindly avoid pure white.',
  stayIntro:
    'Historic Florentine residences welcome our guests minutes from Villa La Pietra, with private evening cars arranged throughout the celebration weekend.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'villa-cora-florence',
      name: 'Villa Cora Florence',
      distance: '10 min by private car',
      note: '19th-century aristocratic villa celebrated for its gilded salons and rose gardens',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Villa+Cora,+Florence,+Italy',
    },
    {
      id: 'il-salviatino',
      name: 'Il Salviatino Firenze',
      distance: '9 min along the hillside',
      note: 'Restored Renaissance palazzo offering warm frescoed suites overlooking Florence',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Il+Salviatino,+Florence,+Italy',
    },
  ],
  giftHeadline: 'Your presence in Tuscany is the sweetest harmony of our lives.',
  giftNote:
    'If you wish to share a lasting gift, turn the porcelain key below to open our musical keepsake box and honeymoon registry.',
  giftRegistryLabel: 'Tuscan Honeymoon & Symphony Home Fund',
  giftRegistryDetails: 'Registry Reference: GIULIA-ALESSANDRO-2027 · Harmonia Registry',
};

export const HARMONIA_SONATA_TEMPLATE: InvitationTemplateDefinition = {
  id: HARMONIA_SONATA_TEMPLATE_ID,
  name: 'Harmonia Sonata',
  subtitle: 'Porcelain Music Box & Harp',
  description:
    'A floral porcelain music box winds open to lift a luminous golden harp in swirling musical notes before unfolding into a scalloped crimson-lily stationery card, paired with spinning brass cylinder countdowns, musical movement chapters, and an interactive wind-up 3D music box gift reveal.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: HARMONIA_SONATA_PALETTE,
  openingVideoUrl: '/assets/templates/harmonia-sonata/opening.mp4',
  openingPosterUrl: '/assets/templates/harmonia-sonata/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/harmonia-sonata/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
  defaultContent: HARMONIA_SONATA_DEFAULT_CONTENT,
};

export const AZURE_HORIZON_TEMPLATE_ID = 'azure-horizon-riviera-bloom';

export const AZURE_HORIZON_PALETTE = {
  primaryBlush: '#76A6D4',
  dustyRose: '#6B8A6E',
  peach: '#E5F0FA',
  champagneGold: '#B89B72',
  lightGold: '#D7E7F6',
  ivory: '#FAFDFE',
  warmCocoa: '#1A3452',
  deepRose: '#2B5685',
} as const;

export const AZURE_HORIZON_ARTWORK_ASSETS = {
  coupleTerrace: '/assets/templates/azure-horizon/images/azure_couple_terrace_1796360421813.jpg',
  ravelloBelvedere: '/assets/templates/azure-horizon/images/azure_ravello_belvedere_1796360423387.jpg',
} as const;

export const AZURE_HORIZON_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'E & L',
  introStanzaOne: 'From boundless sapphire skies\nto terraced coastal hydrangeas,',
  introStanzaTwo: 'we joyfully invite you to witness\nthe horizon of our forever.',
  partnerOne: 'ELENA',
  partnerTwo: 'LUCAS',
  weddingDate: 'Saturday, 10 July 2027',
  weddingIsoDate: '2027-07-10T17:30:00+02:00',
  weddingTime: 'Five-thirty in the evening',
  venueName: 'Belvedere di Ravello',
  venueLocation: 'Amalfi Coast, Italy',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ravello,+Amalfi+Coast,+Italy',
  additionalMessage: 'A luminous coastal evening of vows,\nsea breezes, and starlit celebration.',
  celebrationDetails: 'BELVEDERE VOWS · SUNSET COCKTAILS · COASTAL GALA',
  rsvpDeadline: 'Kindly RSVP by 5 June 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createDefaultRsvpConfig(),
  musicEnabled: true,
  musicTitle: 'Azure Riviera Strings & Piano',
  musicUrl: '/assets/petal-atelier-theme.mp3',
  familiesLineOne: 'David & Sophia Lindholm',
  familiesLineTwo: 'Gabriel & Clara Moreau',
  loveStory: [
    {
      id: 'azure-one',
      chapter: '01',
      year: '2022',
      title: 'A Compass Pointed South',
      location: 'Nice, French Riviera',
      story:
        'Sharing a window table overlooking sunlit blue sailboats turned a chance coastal delay into an afternoon that reshaped both our horizons.',
    },
    {
      id: 'azure-two',
      chapter: '02',
      year: '2024',
      title: 'Summer Under Blue Hydrangeas',
      location: 'Positano & Capri, Italy',
      story:
        'Salty twilight breezes, linen notebooks filled with seaside sketches, and endless laughter along cliffside footpaths taught us what forever feels like.',
    },
    {
      id: 'azure-three',
      chapter: '03',
      year: '2026',
      title: 'Where Sky Meets the Sea',
      location: 'Ravello, Amalfi Coast',
      story:
        'High above the shimmering Mediterranean horizon surrounded by sky-blue hydrangeas, Lucas knelt on the marble belvedere—and Elena said yes.',
    },
  ],
  welcomeEventTitle: 'Coastal Sunset Spritz Soirée',
  welcomeEventVenue: 'The Hydrangea Sea Terrace',
  welcomeEventDate: 'Friday, 9 July 2027 · 6:00 PM',
  welcomeEventNote: 'Chilled Franciacorta, coastal lemon aperitifs & acoustic guitar',
  timeline: [
    {
      id: 'azure-arrival',
      time: '5:00 PM',
      title: 'Marble Belvedere Welcome',
      subtitle: 'Citrus refreshments overlooking the boundless Amalfi horizon',
    },
    {
      id: 'azure-ceremony',
      time: '5:30 PM',
      title: 'Horizon Terrace Vows',
      subtitle: 'Sunlit ceremony framed by blue hydrangeas and Mediterranean sea breezes',
    },
    {
      id: 'azure-cocktail',
      time: '6:45 PM',
      title: 'Golden-Hour Sea Aperitivo',
      subtitle: 'Artisanal coastal bites, live strings & cliffside twilight portraits',
    },
    {
      id: 'azure-dinner',
      time: '8:15 PM',
      title: 'Starlit Pergola Banquet',
      subtitle: 'Four-course Mediterranean summer dinner beneath warm sea-glass lanterns',
    },
    {
      id: 'azure-dance',
      time: '10:45 PM',
      title: 'Midnight Dance Above the Waves',
      subtitle: 'Amalfi wedding cake, signature cocktails & celebration under the stars',
    },
  ],
  dressCodeTitle: 'Riviera Sky Formal',
  dressCodeSubtitle:
    'Breezy summer formal silhouettes in hydrangea blue, periwinkle silk, coastal linen, olive leaf, and deep Riviera navy. Kindly avoid pure white.',
  stayIntro:
    'Sun-drenched cliffside sanctuaries await our guests in Ravello, with private evening cars arranged between each villa and the Belvedere.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'palazzo-avino-azure',
      name: 'Palazzo Avino Ravello',
      distance: '5 min stroll along the ridge',
      note: 'Historic coastal palace famed for panoramic sea terraces and garden tranquillity',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Palazzo+Avino,+Ravello,+Italy',
    },
    {
      id: 'villa-fraulo',
      name: 'Villa Fraulo Belvedere',
      distance: '7 min walk through the piazza',
      note: 'Bright Mediterranean suites carved above the sparkling sapphire coastline',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Villa+Fraulo,+Ravello,+Italy',
    },
  ],
  giftHeadline: 'Your presence above the Amalfi Coast is our most cherished treasure.',
  giftNote:
    'Should you wish to send a blessing for our new journey, tap the brass celestial compass below to reveal our coastal honeymoon & home registry.',
  giftRegistryLabel: 'Mediterranean Honeymoon & Home Registry',
  giftRegistryDetails: 'Registry Reference: ELENA-LUCAS-2027 · Azure Horizon Fund',
};

export const AZURE_HORIZON_TEMPLATE: InvitationTemplateDefinition = {
  id: AZURE_HORIZON_TEMPLATE_ID,
  name: 'Azure Horizon',
  subtitle: 'Celestial Zoom & Hydrangea',
  description:
    'A breathtaking orbital zoom dives from starry space through sunlit clouds down into an Amalfi hillside wedding ceremony before unveiling a scalloped blue-hydrangea invitation, paired with 3D coastal compass countdowns, panoramic postcard chapters, and an interactive spinning brass compass gift reveal.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: AZURE_HORIZON_PALETTE,
  openingVideoUrl: '/assets/templates/azure-horizon/opening.mp4',
  openingPosterUrl: '/assets/templates/azure-horizon/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/azure-horizon/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
  defaultContent: AZURE_HORIZON_DEFAULT_CONTENT,
};

export const ARCANA_OF_TWO_TEMPLATE_ID = 'arcana-of-two-celestial-tarot';

export const ARCANA_OF_TWO_PALETTE = {
  primaryBlush: '#3A1949',
  dustyRose: '#6C3D7A',
  peach: '#F0CE84',
  champagneGold: '#E0B866',
  lightGold: '#F5DFAA',
  ivory: '#FAF0DC',
  warmCocoa: '#2B142E',
  deepRose: '#A37425',
} as const;

export const ARCANA_OF_TWO_ARTWORK_ASSETS = {
  coupleTarot: '/assets/templates/arcana-of-two/images/arcana_couple_celestial_tarot_1796372802086.jpg',
  candlelitBanquet: '/assets/templates/arcana-of-two/images/arcana_candlelit_velvet_banquet_1796372804012.jpg',
} as const;

export const ARCANA_OF_TWO_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'A & S',
  introStanzaOne: 'Written in starlight and sealed\nby two hearts drawn across the sky,',
  introStanzaTwo: 'we invite you beneath the moon\nto witness our timeless union.',
  partnerOne: 'AMARA',
  partnerTwo: 'SEBASTIAN',
  weddingDate: 'Saturday, 23 October 2027',
  weddingIsoDate: '2027-10-23T18:00:00+02:00',
  weddingTime: "Six o'clock at twilight",
  venueName: 'Palazzo delle Stelle',
  venueLocation: 'Venice, Italy',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Venice,+Italy',
  additionalMessage: 'A candlelit celestial evening of vows,\nvelvet skies, and gilded celebration.',
  celebrationDetails: 'CEREMONY · STARLIT BANQUET · MIDNIGHT TOAST',
  rsvpDeadline: 'Kindly RSVP by 20 September 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createDefaultRsvpConfig(),
  musicEnabled: true,
  musicTitle: 'Arcana Nocturne Celestial Theme',
  musicUrl: '/assets/petal-atelier-theme.mp3',
  familiesLineOne: 'Victor & Celeste Moreau',
  familiesLineTwo: 'Julian & Nadia Valenti',
  loveStory: [
    {
      id: 'arcana-one',
      chapter: '01',
      year: '2022',
      title: 'The Moonlit Observatory',
      location: 'Prague, Czechia',
      story:
        'A meteor shower above the astronomer’s terrace sparked a midnight conversation that lasted until dawn painted the spires in gold.',
    },
    {
      id: 'arcana-two',
      chapter: '02',
      year: '2024',
      title: 'Constellations Over Lisbon',
      location: 'Lisbon, Portugal',
      story:
        'Candlelit fado evenings, handwritten star maps tucked inside coat pockets, and the quiet certainty that fate had dealt us our truest hand.',
    },
    {
      id: 'arcana-three',
      chapter: '03',
      year: '2026',
      title: 'The Lovers Card Drawn',
      location: 'Venice, Italy',
      story:
        'Beneath a crescent moon reflecting over a quiet Venetian courtyard, Sebastian turned over a gilded heirloom card—and Amara said yes.',
    },
  ],
  welcomeEventTitle: 'Candlelit Velvet Observatory Soirée',
  welcomeEventVenue: 'The Celestial Cloister Pavilion',
  welcomeEventDate: 'Friday, 22 October 2027 · 7:00 PM',
  welcomeEventNote: 'Vintage champagne, chamber cello & starlit artisanal bites',
  timeline: [
    {
      id: 'arcana-arrival',
      time: '5:30 PM',
      title: 'Candlelit Cloister Arrival',
      subtitle: 'Golden apéritifs beneath velvet drapes and floating lanterns',
    },
    {
      id: 'arcana-ceremony',
      time: '6:00 PM',
      title: 'Twilight Celestial Vows',
      subtitle: 'Intimate exchange of promises beneath the gilded observatory dome',
    },
    {
      id: 'arcana-cocktail',
      time: '7:15 PM',
      title: 'Lunar Courtyard Cocktail Hour',
      subtitle: 'Signature botanical elixirs & string quartet under rising stars',
    },
    {
      id: 'arcana-dinner',
      time: '8:30 PM',
      title: 'Grand Velvet Hall Banquet',
      subtitle: 'Four-course autumn tasting feast illuminated by taper candles',
    },
    {
      id: 'arcana-dance',
      time: '11:00 PM',
      title: 'Midnight Waltz & Starlight Toast',
      subtitle: 'Tiered wedding cake, espresso martinis & dancing into the night',
    },
  ],
  dressCodeTitle: 'Celestial Black Tie',
  dressCodeSubtitle:
    'Rich evening silhouettes in royal plum, midnight velvet, antique gold, champagne ivory, and obsidian noir. Kindly avoid pure white.',
  stayIntro:
    'Historic Venetian palazzos sit moments away by private water launch, curated for a seamless and enchanting wedding weekend.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'aman-venice-arcana',
      name: 'Palazzo Papadopoli Sanctuary',
      distance: '4 min by private water launch',
      note: 'Frescoed canal-side suites with candlelit courtyard gardens and spa',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Grand+Canal,+Venice,+Italy',
    },
    {
      id: 'gritti-palace-arcana',
      name: 'The Grand Canal Atelier Hotel',
      distance: '6 min stroll across the bridge',
      note: 'Timeless Venetian velvet interiors overlooking shimmering evening waters',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=San+Marco,+Venice,+Italy',
    },
  ],
  giftHeadline: 'Your presence beneath the stars is our most luminous gift.',
  giftNote:
    'Should you wish to bestow an additional blessing, flip the gilded tarot card below to unveil our honeymoon & home registry.',
  giftRegistryLabel: 'Celestial Honeymoon & Home Registry',
  giftRegistryDetails: 'Registry Reference: AMARA-SEBASTIAN-2027 · Arcana Keepsake Fund',
};

export const ARCANA_OF_TWO_TEMPLATE: InvitationTemplateDefinition = {
  id: ARCANA_OF_TWO_TEMPLATE_ID,
  name: 'Arcana of Two',
  subtitle: 'Celestial Tarot & Velvet',
  description:
    'A gilded velvet tarot deck fans open and flips to reveal The Lovers, The Sun, and The Star before unveiling a gold-foiled parchment invitation paired with 3D flipping tarot story cards, constellation timelines, and an interactive oracle gift reveal.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: ARCANA_OF_TWO_PALETTE,
  openingVideoUrl: '/assets/templates/arcana-of-two/opening.mp4',
  openingPosterUrl: '/assets/templates/arcana-of-two/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/arcana-of-two/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
  defaultContent: ARCANA_OF_TWO_DEFAULT_CONTENT,
};

export const LUMIERE_CINEMA_TEMPLATE_ID = 'lumiere-cinema-premiere-atelier';

export const LUMIERE_CINEMA_PALETTE = {
  primaryBlush: '#F2B8B8',
  dustyRose: '#8E7968',
  peach: '#E5CBA6',
  champagneGold: '#C4A47C',
  lightGold: '#EFE6DB',
  ivory: '#FAF6F1',
  warmCocoa: '#2B3E47',
  deepRose: '#4A6873',
} as const;

export const LUMIERE_CINEMA_ARTWORK_ASSETS = {
  coupleCinema: '/assets/templates/lumiere-cinema/images/lumiere_couple_cinema_terrace_1796372804922.jpg',
  premiereCourtyard: '/assets/templates/lumiere-cinema/images/lumiere_grand_premiere_courtyard_1796372805394.jpg',
} as const;

export const LUMIERE_CINEMA_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'C & H',
  introStanzaOne: 'Captured frame by frame in golden light\nand written as our favourite story,',
  introStanzaTwo: 'we warmly invite you to the grand\npremiere of our forever.',
  partnerOne: 'CAMILLE',
  partnerTwo: 'HENRI',
  weddingDate: 'Saturday, 11 September 2027',
  weddingIsoDate: '2027-09-11T17:30:00+02:00',
  weddingTime: "Five-thirty in the afternoon",
  venueName: 'Villa Ephrussi Cinema Terrace',
  venueLocation: 'Saint-Jean-Cap-Ferrat, France',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Villa+Ephrussi+de+Rothschild,+France',
  additionalMessage: 'An unforgettable Riviera premiere of vows,\nvintage cinema charm, and starlit celebration.',
  celebrationDetails: 'PREMIERE VOWS · COURTYARD DINNER · MIDNIGHT REEL',
  rsvpDeadline: 'Kindly RSVP by 10 August 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createDefaultRsvpConfig(),
  musicEnabled: true,
  musicTitle: 'Lumière Riviera Piano Overture',
  musicUrl: '/assets/petal-atelier-theme.mp3',
  familiesLineOne: 'Laurent & Colette Delacroix',
  familiesLineTwo: 'Olivier & Geneviève Beaumont',
  loveStory: [
    {
      id: 'lumiere-one',
      chapter: '01',
      year: '2022',
      title: 'A Classic Screening on Rue Champollion',
      location: 'Paris, France',
      story:
        'Reaching for the last two balcony seats at a midnight French New Wave revival turned a chance smile into a lifelong dialogue.',
    },
    {
      id: 'lumiere-two',
      chapter: '02',
      year: '2024',
      title: 'Golden-Hour Reels Along the Coast',
      location: 'Cannes & Antibes, France',
      story:
        'Rolls of 35mm film, warm croissants by the harbour, and seaside evenings beneath string lights showed us what home truly looks like.',
    },
    {
      id: 'lumiere-three',
      chapter: '03',
      year: '2026',
      title: 'The Final Scene Begins Forever',
      location: 'Saint-Jean-Cap-Ferrat, France',
      story:
        'Overlooking the rose gardens at sunset beside a vintage film projector showing our favourite memories, Henri asked—and Camille said yes.',
    },
  ],
  welcomeEventTitle: 'Opening Night Courtyard Reception',
  welcomeEventVenue: 'The Starlit Cinema Villa Courtyard',
  welcomeEventDate: 'Friday, 10 September 2027 · 6:30 PM',
  welcomeEventNote: 'Chilled Riviera rosé, vintage film projection & twilight jazz trio',
  timeline: [
    {
      id: 'lumiere-arrival',
      time: '5:00 PM',
      title: 'Red-Carpet Garden Arrival',
      subtitle: 'Welcome champagne & live jazz along the blush-lily terrace',
    },
    {
      id: 'lumiere-ceremony',
      time: '5:30 PM',
      title: 'Feature Premiere Vows',
      subtitle: 'Sunlit ceremony framed by Riviera sea breezes and blush lilies',
    },
    {
      id: 'lumiere-cocktail',
      time: '6:45 PM',
      title: 'Golden-Hour Aperitivo & 35mm Portraits',
      subtitle: 'Artisanal French canapés & candid analog film photography',
    },
    {
      id: 'lumiere-dinner',
      time: '8:15 PM',
      title: 'Open-Air Courtyard Cinema Banquet',
      subtitle: 'Candlelit Provençal tasting dinner beneath bistro string lights',
    },
    {
      id: 'lumiere-dance',
      time: '10:45 PM',
      title: 'First Dance & Midnight Afterparty',
      subtitle: 'Tiered wedding patisserie, signature cocktails & live DJ set',
    },
  ],
  dressCodeTitle: 'Riviera Premiere Formal',
  dressCodeSubtitle:
    'Refined cinema elegance in misty slate blue, blush lily rose, vintage bronze, ivory silk, and midnight noir. Kindly avoid pure white.',
  stayIntro:
    'Sunlit coastal hotels and boutique villas sit minutes from the Riviera terrace, with evening chauffeur transfers arranged for all guests.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'grand-hotel-cap-ferrat',
      name: 'Grand-Hôtel du Cap-Ferrat',
      distance: '6 min scenic coastal drive',
      note: 'Iconic Mediterranean palace surrounded by pine groves and sea cliffs',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Grand-Hotel+du+Cap-Ferrat,+France',
    },
    {
      id: 'royal-riviera-lumiere',
      name: 'Hôtel Royal-Riviera',
      distance: '5 min along the promenade',
      note: 'Neo-Hellenic coastal suites with private sandy cove and terraced gardens',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Royal-Riviera,+Saint-Jean-Cap-Ferrat,+France',
    },
  ],
  giftHeadline: 'Your presence at our premiere is the greatest treasure.',
  giftNote:
    'If you wish to add a token of love to our next chapter, snap the director’s clapperboard below to reveal our honeymoon production fund.',
  giftRegistryLabel: 'Honeymoon Production & Home Fund',
  giftRegistryDetails: 'Registry Reference: CAMILLE-HENRI-2027 · Lumière Keepsake Fund',
};

export const LUMIERE_CINEMA_TEMPLATE: InvitationTemplateDefinition = {
  id: LUMIERE_CINEMA_TEMPLATE_ID,
  name: 'Lumière Cinema',
  subtitle: 'Vintage Reel & Premiere',
  description:
    'A glowing vintage 35mm cinema projector springs to life, unfurling golden filmstrips into a blush-lily ivory cinema screen paired with mechanical split-flap countdowns, interactive 35mm film-reel chapters, and a snapping director’s clapperboard gift reveal.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: LUMIERE_CINEMA_PALETTE,
  openingVideoUrl: '/assets/templates/lumiere-cinema/opening.mp4',
  openingPosterUrl: '/assets/templates/lumiere-cinema/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/lumiere-cinema/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
  defaultContent: LUMIERE_CINEMA_DEFAULT_CONTENT,
};

export const LANTERN_LOTUS_TEMPLATE_ID = 'lantern-lotus-floating-sky';

export const LANTERN_LOTUS_PALETTE = {
  primaryBlush: '#132444',
  dustyRose: '#F4A2B2',
  peach: '#FFDF9E',
  champagneGold: '#F7B955',
  lightGold: '#FAF0DA',
  ivory: '#FAF0DA',
  warmCocoa: '#0C1830',
  deepRose: '#D67C2B',
} as const;

export const LANTERN_LOTUS_ARTWORK_ASSETS = {
  lanternSky: '/assets/templates/lantern-lotus/images/lantern-lotus-scene-a.jpg',
  lakePavilion: '/assets/templates/lantern-lotus/images/lantern-lotus-scene-b.jpg',
} as const;

export const LANTERN_LOTUS_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'M & K',
  introStanzaOne: 'As a thousand lanterns rise above still waters\nand carry our quiet promises skyward,',
  introStanzaTwo: 'we invite you beneath the full moon\nto celebrate the beginning of our forever.',
  partnerOne: 'MAYA',
  partnerTwo: 'KAI',
  weddingDate: 'Saturday, 13 November 2027',
  weddingIsoDate: '2027-11-13T18:00:00+07:00',
  weddingTime: "Six o'clock in the evening",
  venueName: 'The Lotus Lake Pavilion',
  venueLocation: 'Chiang Mai, Thailand',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chiang+Mai,+Thailand',
  additionalMessage: 'An enchanted moonlit evening of vows,\nfloating lanterns, and lakeside dining.',
  celebrationDetails: 'LAKESIDE VOWS · LANTERN RELEASE · STARLIT BANQUET',
  rsvpDeadline: 'Kindly RSVP by 10 October 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createDefaultRsvpConfig(),
  musicEnabled: true,
  musicTitle: 'Lantern Lotus Moonlit Overture',
  musicUrl: '/assets/petal-atelier-theme.mp3',
  familiesLineOne: 'Daniel & Linnea Chen',
  familiesLineTwo: 'Arthur & Mei-Ling Sato',
  loveStory: [
    {
      id: 'lantern-one',
      chapter: '01',
      year: '2022',
      title: 'A Lantern By The Riverbank',
      location: 'Kyoto, Japan',
      story:
        'Sharing shelter beneath autumn maples as floating river candles drifted past turned a quiet evening into our most cherished memory.',
    },
    {
      id: 'lantern-two',
      chapter: '02',
      year: '2024',
      title: 'Evening Boats Across Calm Waters',
      location: 'Luang Prabang, Laos',
      story:
        'Golden temples reflected on glass-still water, fragrant lotus blossoms, and endless laughter made it effortless to picture forever.',
    },
    {
      id: 'lantern-three',
      chapter: '03',
      year: '2026',
      title: 'A Thousand Wishes Ascend',
      location: 'Chiang Mai, Thailand',
      story:
        'As our first sky lantern floated into the indigo night above the pavilion, Kai knelt beside the lotus pond—and Maya said yes.',
    },
  ],
  welcomeEventTitle: 'Moonlit Lotus Pond Welcome',
  welcomeEventVenue: 'The Water-Lantern Pavilion Terrace',
  welcomeEventDate: 'Friday, 12 November 2027 · 6:30 PM',
  welcomeEventNote: 'Chilled jasmine cocktails, acoustic flute & floating candle blessings',
  timeline: [
    {
      id: 'lantern-arrival',
      time: '5:15 PM',
      title: 'Lakeside Lotus Arrival',
      subtitle: 'Botanical refreshments along the candlelit timber pier',
    },
    {
      id: 'lantern-ceremony',
      time: '6:00 PM',
      title: 'Moonlit Pavilion Vows',
      subtitle: 'Sacred lakeside ceremony surrounded by blooming pink lotuses',
    },
    {
      id: 'lantern-release',
      time: '7:00 PM',
      title: 'Sky Lantern Release Ceremony',
      subtitle: 'Guests light and release glowing paper lanterns together beneath the stars',
    },
    {
      id: 'lantern-banquet',
      time: '8:00 PM',
      title: 'Golden Water-Edge Banquet',
      subtitle: 'Four-course artisanal feast illuminated by warm floating lanterns',
    },
    {
      id: 'lantern-dance',
      time: '10:30 PM',
      title: 'First Dance & Midnight Toast',
      subtitle: 'Wedding patisserie, signature elixirs & music under the full moon',
    },
  ],
  dressCodeTitle: 'Midnight Lantern Formal',
  dressCodeSubtitle:
    'Flowing evening silhouettes in midnight indigo, lantern gold, lotus rose, champagne ivory, and deep sapphire. Kindly avoid pure white.',
  stayIntro:
    'Tranquil lakeside resorts and riverside sanctuaries await minutes from the pavilion, with private evening shuttles arranged for all guests.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'four-seasons-lantern',
      name: 'The Pavilion Gardens Sanctuary',
      distance: '6 min private transfer',
      note: 'Lush hillside pavilions overlooking tranquil lotus terraces and misted peaks',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chiang+Mai+Luxury+Resort,+Thailand',
    },
    {
      id: 'anantara-lantern',
      name: 'Riverside Lantern Suites',
      distance: '8 min along the river',
      note: 'Serene teakwood suites framed by reflecting pools and glowing garden lanterns',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ping+River+Chiang+Mai,+Thailand',
    },
  ],
  giftHeadline: 'Your presence beneath the lanterns is our brightest blessing.',
  giftNote:
    'Should you wish to share an additional wish for our home and travels, tap the glowing sky lantern below to release it and reveal our registry.',
  giftRegistryLabel: 'Honeymoon & Home Lantern Fund',
  giftRegistryDetails: 'Registry Reference: MAYA-KAI-2027 · Lantern Lotus Keepsake Fund',
};

export const LANTERN_LOTUS_TEMPLATE: InvitationTemplateDefinition = {
  id: LANTERN_LOTUS_TEMPLATE_ID,
  name: 'Lantern Lotus',
  subtitle: 'Sky Lanterns & Pavilion',
  description:
    'A glowing lotus-etched sky lantern rises from a moonlit lakeside pavilion and transforms with golden stardust into an arched lotus invitation, paired with glowing lantern countdowns, wish-lantern story chapters, and an interactive sky-lantern gift release.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: LANTERN_LOTUS_PALETTE,
  openingVideoUrl: '/assets/templates/lantern-lotus/opening.mp4',
  openingPosterUrl: '/assets/templates/lantern-lotus/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/lantern-lotus/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
  defaultContent: LANTERN_LOTUS_DEFAULT_CONTENT,
};

export const SAHARA_SOLSTICE_TEMPLATE_ID = 'sahara-solstice-desert-boho';

export const SAHARA_SOLSTICE_PALETTE = {
  primaryBlush: '#E8CFAF',
  dustyRose: '#C66B43',
  peach: '#E5A08B',
  champagneGold: '#D49A74',
  lightGold: '#F8EFE2',
  ivory: '#FCF6EE',
  warmCocoa: '#4B2F20',
  deepRose: '#A14B29',
} as const;

export const SAHARA_SOLSTICE_ARTWORK_ASSETS = {
  macrameArch: '/assets/templates/sahara-solstice/images/sahara-solstice-scene-a.jpg',
  goldenDunes: '/assets/templates/sahara-solstice/images/sahara-solstice-scene-b.jpg',
} as const;

export const SAHARA_SOLSTICE_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'L & O',
  introStanzaOne: 'Where golden dunes meet a painted twilight sky\nand warm desert winds carry our vows,',
  introStanzaTwo: 'we invite you beneath the setting sun\nto celebrate our desert solstice union.',
  partnerOne: 'LAYLA',
  partnerTwo: 'OMAR',
  weddingDate: 'Saturday, 16 October 2027',
  weddingIsoDate: '2027-10-16T16:30:00+01:00',
  weddingTime: "Four-thirty at golden hour",
  venueName: 'Agafay Golden Dunes Camp',
  venueLocation: 'Marrakech Desert, Morocco',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Agafay+Desert,+Morocco',
  additionalMessage: 'A warm bohemian evening of sunset vows,\nwoven lanterns, and starlit desert dining.',
  celebrationDetails: 'SUNSET VOWS · DUNE COCKTAILS · STARLIT FEAST',
  rsvpDeadline: 'Kindly RSVP by 15 September 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createDefaultRsvpConfig(),
  musicEnabled: true,
  musicTitle: 'Sahara Solstice Sunset Acoustic',
  musicUrl: '/assets/petal-atelier-theme.mp3',
  familiesLineOne: 'Karim & Samira Haddad',
  familiesLineTwo: 'Nabil & Yasmin Mansour',
  loveStory: [
    {
      id: 'sahara-one',
      chapter: '01',
      year: '2022',
      title: 'Coffee At A Sunlit Pottery Studio',
      location: 'Seville, Spain',
      story:
        'Admiring the same hand-thrown terracotta vessel on a bright spring morning sparked an afternoon stroll that never truly ended.',
    },
    {
      id: 'sahara-two',
      chapter: '02',
      year: '2024',
      title: 'Campfires Beneath Desert Stars',
      location: 'Wadi Rum, Jordan',
      story:
        'Warm mint tea by glowing brass lanterns, golden twilight dunes, and quiet conversations beneath a canopy of constellations.',
    },
    {
      id: 'sahara-three',
      chapter: '03',
      year: '2026',
      title: 'A Promise At Golden Hour',
      location: 'Agafay, Morocco',
      story:
        'As the desert sun dipped into soft terracotta clouds beside swaying pampas plumes, Omar asked—and Layla said yes.',
    },
  ],
  welcomeEventTitle: 'Sunset Dunes Welcome Lounge',
  welcomeEventVenue: 'The Pampas & Lantern Ridge',
  welcomeEventDate: 'Friday, 15 October 2027 · 5:30 PM',
  welcomeEventNote: 'Spiced orange-blossom cocktails, live oud guitar & firepit cushions',
  timeline: [
    {
      id: 'sahara-welcome',
      time: '4:00 PM',
      title: 'Desert Pavilion Arrival',
      subtitle: 'Chilled hibiscus welcome drinks along the sunlit dune ridge',
    },
    {
      id: 'sahara-ceremony',
      time: '4:45 PM',
      title: 'Macramé Arch Ceremony',
      subtitle: 'Intimate vows framed by golden pampas grass and amber skies',
    },
    {
      id: 'sahara-cocktails',
      time: '6:00 PM',
      title: 'Golden Hour Sunset Cocktails',
      subtitle: 'Handcrafted desert apéritifs, acoustic strings & sunset portraits',
    },
    {
      id: 'sahara-dinner',
      time: '7:30 PM',
      title: 'Candlelit Dune Reception Dinner',
      subtitle: 'Long linen banquet tables lit by hundreds of woven brass lanterns',
    },
    {
      id: 'sahara-afterparty',
      time: '10:00 PM',
      title: 'Starlit Oasis After Party',
      subtitle: 'Desert lounges, sweet pastries & dancing beneath the night sky',
    },
  ],
  dressCodeTitle: 'Desert Boho Formal',
  dressCodeSubtitle:
    'Breezy elevated silhouettes in terracotta, warm sand, sunset blush, desert sage, and canyon clay. Kindly avoid pure white.',
  stayIntro:
    'Luxury desert lodges and sunlit palm retreats await nearby, with private 4x4 evening transfers arranged for every guest.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'scarabeo-sahara',
      name: 'Dune Horizon Luxury Camp',
      distance: '5 min across the ridge',
      note: 'Canvas luxury suites with panoramic sunset terraces and lantern-lit lounges',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Agafay+Luxury+Camp,+Morocco',
    },
    {
      id: 'oberoi-sahara',
      name: 'The Olive Grove Oasis Resort',
      distance: '20 min private chauffeur',
      note: 'Tranquil sandstone villas surrounded by citrus orchards and mountain views',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Marrakech+Oasis+Resort,+Morocco',
    },
  ],
  giftHeadline: 'Your presence across the dunes is our greatest gift.',
  giftNote:
    'Should you wish to contribute to our home and honeymoon adventures, untie the woven macramé keepsake pouch below.',
  giftRegistryLabel: 'Desert Honeymoon & Home Fund',
  giftRegistryDetails: 'Registry Reference: LAYLA-OMAR-2027 · Sahara Solstice Fund',
};

export const SAHARA_SOLSTICE_TEMPLATE: InvitationTemplateDefinition = {
  id: SAHARA_SOLSTICE_TEMPLATE_ID,
  name: 'Sahara Solstice',
  subtitle: 'Desert Boho & Macramé',
  description:
    'A golden desert sunset transforms into a handcrafted macramé and pampas arch unveiling a tasseled parchment invitation, paired with sculpted dune countdowns, The Sun Journey interactive curved solar timeline, and an untying macramé gift pouch.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: SAHARA_SOLSTICE_PALETTE,
  openingVideoUrl: '/assets/templates/sahara-solstice/opening.mp4',
  openingPosterUrl: '/assets/templates/sahara-solstice/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/sahara-solstice/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
  defaultContent: SAHARA_SOLSTICE_DEFAULT_CONTENT,
};

export const RIAD_ZELLIGE_TEMPLATE_ID = 'riad-zellige-mosaic-courtyard';

export const RIAD_ZELLIGE_PALETTE = {
  primaryBlush: '#1A4B84',
  dustyRose: '#D83C74',
  peach: '#E3A02B',
  champagneGold: '#C45735',
  lightGold: '#EFE7DA',
  ivory: '#FBF7F0',
  warmCocoa: '#173252',
  deepRose: '#1C7A6E',
} as const;

export const RIAD_ZELLIGE_ARTWORK_ASSETS = {
  mosaicStar: '/assets/templates/riad-zellige/images/riad-zellige-scene-a.jpg',
  riadCourtyard: '/assets/templates/riad-zellige/images/riad-zellige-scene-b.jpg',
} as const;

export const RIAD_ZELLIGE_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'N & T',
  introStanzaOne: 'Piece by piece, like hand-cut mosaic tiles\nforming one timeless courtyard star,',
  introStanzaTwo: 'we joyfully invite you inside the riad\nto celebrate our marriage beneath the lanterns.',
  partnerOne: 'NADIA',
  partnerTwo: 'TARIQ',
  weddingDate: 'Saturday, 2 October 2027',
  weddingIsoDate: '2027-10-02T17:30:00+01:00',
  weddingTime: "Five-thirty in the evening",
  venueName: 'Riad El Zellige Palace',
  venueLocation: 'Marrakech, Morocco',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Marrakech+Medina,+Morocco',
  additionalMessage: 'An unforgettable evening of courtyard vows,\norange-blossom scents, and lantern-lit celebration.',
  celebrationDetails: 'COURTYARD VOWS · FOUNTAIN APERITIF · GRAND FEAST',
  rsvpDeadline: 'Kindly RSVP by 1 September 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createDefaultRsvpConfig(),
  musicEnabled: true,
  musicTitle: 'Riad Zellige Courtyard Strings',
  musicUrl: '/assets/petal-atelier-theme.mp3',
  familiesLineOne: 'Hassan & Leila Benali',
  familiesLineTwo: 'Farid & Soraya Idrissi',
  loveStory: [
    {
      id: 'riad-one',
      chapter: '01',
      year: '2022',
      title: 'Blue Tiles & Orange Trees',
      location: 'Fez, Morocco',
      story:
        'Tracing ancient geometric patterns at a sunlit artisan courtyard brought two architecture lovers into a conversation that lasted until dusk.',
    },
    {
      id: 'riad-two',
      chapter: '02',
      year: '2024',
      title: 'Bougainvillea Over The Terrace',
      location: 'Essaouira, Morocco',
      story:
        'Ocean breezes, rooftop mint tea, and vibrant magenta petals drifting across carved limestone showed us how effortlessly we fit together.',
    },
    {
      id: 'riad-three',
      chapter: '03',
      year: '2026',
      title: 'By The Marble Courtyard Fountain',
      location: 'Marrakech, Morocco',
      story:
        'Under glowing pierced brass lanterns as rose petals floated on the marble fountain, Tariq asked—and Nadia said yes.',
    },
  ],
  welcomeEventTitle: 'Fountain Courtyard Welcome Soirée',
  welcomeEventVenue: 'The Bougainvillea & Citrus Patio',
  welcomeEventDate: 'Friday, 1 October 2027 · 6:30 PM',
  welcomeEventNote: 'Artisanal mint tea service, chilled citrus spritzers & Andalusian strings',
  timeline: [
    {
      id: 'riad-arrival',
      time: '5:00 PM',
      title: 'Carved Archway Arrival',
      subtitle: 'Rosewater welcome and chilled refreshments beside the citrus grove',
    },
    {
      id: 'riad-ceremony',
      time: '5:30 PM',
      title: 'Marble Fountain Vows',
      subtitle: 'Ceremony framed by hand-laid zellige tilework and magenta bougainvillea',
    },
    {
      id: 'riad-cocktails',
      time: '6:45 PM',
      title: 'Lantern Patio Aperitivo',
      subtitle: 'Signature saffron cocktails, artisanal bites & sunset courtyard portraits',
    },
    {
      id: 'riad-feast',
      time: '8:15 PM',
      title: 'Royal Riad Courtyard Banquet',
      subtitle: 'Multi-course Moroccan & Mediterranean dinner beneath brass lanterns',
    },
    {
      id: 'riad-dance',
      time: '10:45 PM',
      title: 'First Dance & Midnight Celebration',
      subtitle: 'Wedding patisserie, live ensemble & dancing around the glowing fountain',
    },
  ],
  dressCodeTitle: 'Marrakech Jewel Formal',
  dressCodeSubtitle:
    'Vibrant festive elegance in Majorelle cobalt, bougainvillea rose, saffron gold, riad emerald, and warm terracotta. Kindly avoid pure white.',
  stayIntro:
    'Boutique medina riads and tranquil palace gardens sit minutes from the courtyard, with private evening escorts arranged for every guest.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'la-mamounia-riad',
      name: 'Palais des Jardins Marrakech',
      distance: '6 min private transfer',
      note: 'Iconic historic palace famed for tiled courtyards, olive groves, and spa',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La+Mamounia,+Marrakech,+Morocco',
    },
    {
      id: 'royal-mansour-riad',
      name: 'The Medina Sanctuary Riads',
      distance: '5 min stroll through the gardens',
      note: 'Private three-story artisan riads adorned with hand-carved plaster and plunge pools',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Royal+Mansour,+Marrakech,+Morocco',
    },
  ],
  giftHeadline: 'Your presence in our courtyard is the finest gift of all.',
  giftNote:
    'If you wish to bestow an additional blessing for our new home, tap the pierced Moorish brass lantern below to illuminate our registry.',
  giftRegistryLabel: 'Marrakech Honeymoon & Home Registry',
  giftRegistryDetails: 'Registry Reference: NADIA-TARIQ-2027 · Riad Zellige Keepsake Fund',
};

export const RIAD_ZELLIGE_TEMPLATE: InvitationTemplateDefinition = {
  id: RIAD_ZELLIGE_TEMPLATE_ID,
  name: 'Riad Zellige',
  subtitle: 'Moroccan Mosaic & Riad',
  description:
    'Hand-cut cobalt, saffron, and terracotta zellige tiles assemble into a star archway opening into a bougainvillea riad fountain courtyard, paired with ceramic tile countdowns, 3D flipping mosaic story tiles, and an illuminating Moorish brass lantern gift reveal.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: RIAD_ZELLIGE_PALETTE,
  openingVideoUrl: '/assets/templates/riad-zellige/opening.mp4',
  openingPosterUrl: '/assets/templates/riad-zellige/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/riad-zellige/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
  defaultContent: RIAD_ZELLIGE_DEFAULT_CONTENT,
};

export const GRAND_OVERTURE_TEMPLATE_ID = 'grand-overture-royal-opera';

export const GRAND_OVERTURE_PALETTE = {
  primaryBlush: '#5C0E18',
  dustyRose: '#881627',
  peach: '#F3D792',
  champagneGold: '#E2BC6C',
  lightGold: '#FAF2E3',
  ivory: '#FAF2E3',
  warmCocoa: '#26080D',
  deepRose: '#9B1E30',
} as const;

export const GRAND_OVERTURE_ARTWORK_ASSETS = {
  orchestraStage: '/assets/templates/grand-overture/images/grand-overture-scene-a.jpg',
  operaHall: '/assets/templates/grand-overture/images/grand-overture-scene-b.jpg',
} as const;

export const GRAND_OVERTURE_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'V & A',
  introStanzaOne: 'As the chandelier dims and the orchestra\nswells into our most cherished melody,',
  introStanzaTwo: 'we invite you to take your seat\nfor the grand overture of our forever.',
  partnerOne: 'VICTORIA',
  partnerTwo: 'ALEXANDER',
  weddingDate: 'Saturday, 27 November 2027',
  weddingIsoDate: '2027-11-27T18:30:00+01:00',
  weddingTime: "Six-thirty in the evening",
  venueName: 'Palais Garnier Grand Foyer',
  venueLocation: 'Vienna, Austria',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vienna+State+Opera,+Austria',
  additionalMessage: 'A black-tie symphonic evening of vows,\nvelvet grandeur, and midnight waltz.',
  celebrationDetails: 'OVERTURE VOWS · CHAMPAGNE FOYER · GRAND WALTZ',
  rsvpDeadline: 'Kindly RSVP by 25 October 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createDefaultRsvpConfig(),
  musicEnabled: true,
  musicTitle: 'Grand Overture Philharmonic Waltz',
  musicUrl: '/assets/petal-atelier-theme.mp3',
  familiesLineOne: 'Edward & Catherine Kensington',
  familiesLineTwo: 'Maximilian & Helena Von Berg',
  loveStory: [
    {
      id: 'overture-one',
      chapter: '01',
      year: '2022',
      title: 'Intermission Beneath The Chandelier',
      location: 'Vienna, Austria',
      story:
        'A shared admiration for a winter violin concerto turned a fleeting intermission toast into hours of conversation after the final curtain.',
    },
    {
      id: 'overture-two',
      chapter: '02',
      year: '2024',
      title: 'Autumn Waltzes Along The Danube',
      location: 'Salzburg, Austria',
      story:
        'Candlelit chamber recitals, rain-glossed cobblestones, and handwritten notes tucked inside concert programmes wrote our favourite symphony.',
    },
    {
      id: 'overture-three',
      chapter: '03',
      year: '2026',
      title: 'Standing Ovation For Forever',
      location: 'Vienna, Austria',
      story:
        'Inside an empty gilded opera box illuminated only by warm stage footlights, Alexander knelt with a heirloom ring—and Victoria said yes.',
    },
  ],
  welcomeEventTitle: 'Chandelier Foyer Champagne Prelude',
  welcomeEventVenue: 'The Gilded Marble Loggia',
  welcomeEventDate: 'Friday, 26 November 2027 · 7:00 PM',
  welcomeEventNote: 'Vintage Cuvée champagne, string quartet & evening hors d’oeuvres',
  timeline: [
    {
      id: 'overture-arrival',
      time: '6:00 PM',
      title: 'Grand Staircase Red-Carpet Arrival',
      subtitle: 'Welcome flutes of champagne beneath crystal chandeliers',
    },
    {
      id: 'overture-ceremony',
      time: '6:30 PM',
      title: 'Symphonic Stage Vows',
      subtitle: 'Ceremony accompanied by live chamber orchestra on the candlelit stage',
    },
    {
      id: 'overture-intermezzo',
      time: '7:45 PM',
      title: 'Chandelier Foyer Intermezzo',
      subtitle: 'Classical cocktails, seasonal canapés & royal gallery portraits',
    },
    {
      id: 'overture-banquet',
      time: '9:00 PM',
      title: 'Gilded Velvet Hall Banquet',
      subtitle: 'Five-course black-tie tasting gala with curated European vintages',
    },
    {
      id: 'overture-finale',
      time: '11:30 PM',
      title: 'First Waltz & Midnight Encore',
      subtitle: 'Viennese wedding torte, orchestra waltz & champagne midnight toast',
    },
  ],
  dressCodeTitle: 'Royal Opera Black Tie',
  dressCodeSubtitle:
    'Floor-length evening gowns and formal tuxedos in opera crimson, velvet noir, baroque gold, champagne satin, and garnet. Kindly avoid pure white.',
  stayIntro:
    'Grand heritage hotels sit just steps along the opera boulevard, with private chauffeur cars awaiting guests throughout the gala weekend.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'sacher-overture',
      name: 'Hotel Sacher Royal Suites',
      distance: '2 min stroll opposite the Opera',
      note: 'Storied Viennese landmark draped in crimson damask, chandeliers, and classic elegance',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Sacher+Wien,+Austria',
    },
    {
      id: 'imperial-overture',
      name: 'Palais Imperial Boulevard Hotel',
      distance: '4 min by private town car',
      note: 'Palatial 19th-century residence featuring marble staircases and gilded salons',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Imperial+Vienna,+Austria',
    },
  ],
  giftHeadline: 'Your presence at our grand gala is our greatest ovation.',
  giftNote:
    'Should you wish to add an encore blessing for our honeymoon & home, tap the velvet opera stage below to part the curtains.',
  giftRegistryLabel: 'Royal Honeymoon & Encore Fund',
  giftRegistryDetails: 'Registry Reference: VICTORIA-ALEXANDER-2027 · Grand Overture Fund',
};

export const GRAND_OVERTURE_TEMPLATE: InvitationTemplateDefinition = {
  id: GRAND_OVERTURE_TEMPLATE_ID,
  name: 'Grand Overture',
  subtitle: 'Royal Opera & Velvet Stage',
  description:
    'Crimson velvet opera curtains part beneath glittering crystal chandeliers as a conductor’s golden baton conjures a gilded invitation arch, paired with Opera Box countdowns, a 3D turning Libretto playbill, ribboned symphonic schedules, and parting velvet curtain gift reveals.',
  collection: 'Designer Collection',
  aspectRatio: '9:16',
  palette: GRAND_OVERTURE_PALETTE,
  openingVideoUrl: '/assets/templates/grand-overture/opening.mp4',
  openingPosterUrl: '/assets/templates/grand-overture/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/grand-overture/final-frame.jpg',
  referenceArtworkUrl: '/assets/templates/petal-atelier/final-frame.jpg',
  defaultContent: GRAND_OVERTURE_DEFAULT_CONTENT,
};

export const TEMPLATE_REGISTRY: readonly InvitationTemplateDefinition[] = [
  LANTERN_LOTUS_TEMPLATE,
  SAHARA_SOLSTICE_TEMPLATE,
  RIAD_ZELLIGE_TEMPLATE,
  GRAND_OVERTURE_TEMPLATE,
  ARCANA_OF_TWO_TEMPLATE,
  LUMIERE_CINEMA_TEMPLATE,
  CHATEAU_GATES_TEMPLATE,
  HARMONIA_SONATA_TEMPLATE,
  AZURE_HORIZON_TEMPLATE,
  AQUA_BLOOM_TEMPLATE,
  VELVET_SOLITAIRE_TEMPLATE,
  DOVE_DISPATCH_TEMPLATE,
  LILAC_LUMIERE_TEMPLATE,
  EMERALD_IRIS_TEMPLATE,
  GILDED_KEEPSAKE_TEMPLATE,
  PETAL_ATELIER_TEMPLATE,
];

export function getTemplateById(id: string): InvitationTemplateDefinition {
  return (
    TEMPLATE_REGISTRY.find((template) => template.id === id) ??
    LANTERN_LOTUS_TEMPLATE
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
