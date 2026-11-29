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
  villaComo: '/assets/designer-templates/images/romantic_villa_como_watercolor_1795759126727.jpg',
  aperitivo: '/assets/designer-templates/images/welcome_aperitivo_watercolor_1795759128309.jpg',
  dressCode: '/assets/designer-templates/images/dress_code_garden_watercolor_1795759129116.jpg',
  lakeHotel: '/assets/designer-templates/images/lake_como_hotel_watercolor_1795759130449.jpg',
  floralCrest: '/assets/designer-templates/images/origami_floral_crest_watercolor_1795759131640.jpg',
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
  musicUrl: '/assets/designer-templates/audio/petal-atelier-theme.mp3',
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
  openingVideoUrl: '/assets/designer-templates/openings/WhatsApp_Video_2026-11-27_at_14.22.50_bec6e4c7.mp4',
  openingPosterUrl: '/assets/designer-templates/posters/petal-atelier-poster.jpg?v=2',
  finalBloomFrameUrl: '/assets/designer-templates/frames/petal-atelier-final-frame.jpg?v=2',
  referenceArtworkUrl: '/assets/designer-templates/frames/petal-atelier-final-frame.jpg',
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
  coupleGarden: '/assets/designer-templates/images/gilded_couple_chateau_garden_1795860519664.jpg',
  parisBookshop: '/assets/designer-templates/images/gilded_paris_bookshop_story_1795860519615.jpg',
  conservatorySoiree: '/assets/designer-templates/images/gilded_conservatory_soiree_1795860521791.jpg',
  heirloomAttire: '/assets/designer-templates/images/gilded_heirloom_attire_1795860522561.jpg',
  versaillesEstate: '/assets/designer-templates/images/gilded_versailles_estate_1795860523944.jpg',
  keepsakeDoorsFront: '/assets/designer-templates/images/gilded_keepsake_doors_front_1795861223436.jpg',
  keepsakeInteriorTray: '/assets/designer-templates/images/gilded_keepsake_velvet_interior_1795861222161.jpg',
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
  musicUrl: '/assets/designer-templates/audio/petal-atelier-theme.mp3',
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
  openingVideoUrl: '/assets/designer-templates/openings/gemini_generated_video_928e6026_e74051e6.mp4',
  openingPosterUrl: '/assets/designer-templates/posters/gilded-keepsake-poster.jpg',
  finalBloomFrameUrl: '/assets/designer-templates/frames/gilded-keepsake-final-frame.jpg',
  referenceArtworkUrl: '/assets/designer-templates/frames/gilded-keepsake-final-frame.jpg',
  defaultContent: GILDED_KEEPSAKE_DEFAULT_CONTENT,
};

export const TEMPLATE_REGISTRY: readonly InvitationTemplateDefinition[] = [
  GILDED_KEEPSAKE_TEMPLATE,
  PETAL_ATELIER_TEMPLATE,
];

export function getTemplateById(id: string): InvitationTemplateDefinition {
  return (
    TEMPLATE_REGISTRY.find((template) => template.id === id) ?? GILDED_KEEPSAKE_TEMPLATE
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
