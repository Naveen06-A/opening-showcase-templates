import type {
  InvitationContent,
  InvitationTemplateDefinition,
  RsvpFormConfig,
} from '../../types/invitation';

function createAnniversaryRsvpConfig(
  overrides: Partial<RsvpFormConfig> = {},
): RsvpFormConfig {
  return {
    collectGuestNames: true,
    foodEnabled: true,
    foodLabel: 'Anniversary Dinner Course',
    foodOptions: [
      'Pan-Seared Mediterranean Sea Bass',
      'Herb-Crusted Filet Mignon',
      'Black Truffle Burrata Ravioli (V)',
      'Charred Heirloom Vegetable Risotto (Vegan)',
    ],
    drinkEnabled: true,
    drinkLabel: 'Toast & Cellar Pairing',
    drinkOptions: [
      'Vintage Brut Rosé Champagne',
      'Sommelier Coastal Wine Pairing',
      'Sunset Citrus Aperitif Spritz',
      'Botanical Zero-Proof Elixir',
    ],
    dietaryEnabled: true,
    dietaryLabel: 'Dietary & Allergy Notes',
    dietaryOptions: [
      'Vegetarian',
      'Vegan',
      'Gluten-Free',
      'Dairy-Free',
      'Nut Allergy',
      'Shellfish-Free',
    ],
    songRequestEnabled: true,
    songRequestLabel: 'Song That Reminds You of Us',
    messageEnabled: true,
    messageLabel: 'Share a Favorite Memory or Anniversary Toast',
    customFields: [
      {
        id: 'anniversary-toast',
        label: 'Joining the Sunset Champagne Toast?',
        type: 'choice',
        scope: 'party',
        options: ['Wouldn’t miss it!', 'Joining for dinner & dancing'],
      },
    ],
    ...overrides,
  };
}

/* =====================================================================
   1. PAPER BOAT VOYAGE — COASTAL SUNSET ANNIVERSARY
   ===================================================================== */
export const VOYAGE_OF_US_TEMPLATE_ID = 'voyage-of-us-paper-boat';

export const VOYAGE_OF_US_PALETTE = {
  primaryBlush: '#1E737D',
  dustyRose: '#D46252',
  peach: '#F7E7CE',
  champagneGold: '#D9A14A',
  lightGold: '#FCE3B4',
  ivory: '#FFFBF4',
  warmCocoa: '#1D3A42',
  deepRose: '#C94B3E',
} as const;

export const VOYAGE_OF_US_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: '10 YEARS',
  introStanzaOne: 'Ten sunlit years across every tide —',
  introStanzaTwo: 'sail with us into our next decade',
  partnerOne: 'ELENA',
  partnerTwo: 'MARCUS',
  weddingDate: 'Saturday, 14 August 2027',
  weddingIsoDate: '2027-08-14T18:00:00+00:00',
  weddingTime: '6:00 PM · Sunset Shore Toast',
  venueName: 'Cala Serena Lantern Cove',
  venueLocation: 'Carmel-by-the-Sea, California',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Carmel-by-the-Sea,+California',
  additionalMessage:
    'An intimate seaside dinner beneath glowing floral lanterns celebrating ten unforgettable years of home, laughter, and adventure.',
  celebrationDetails: 'SUNSET ARCH TOAST · SEASIDE DINNER · LANTERN DANCING',
  rsvpDeadline: 'Kindly reply by 25 July 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createAnniversaryRsvpConfig({
    foodLabel: 'Coastal Dinner Entrée',
    foodOptions: [
      'Grilled Pacific Halibut & Lemon Capers',
      'Rosemary-Roasted Tenderloin & Fig Jus',
      'Saffron Lobster & Heirloom Tomato Pasta',
      'Wild Mushroom & Pine Nut Risotto (V)',
    ],
    drinkLabel: 'Harbor Bar Pairing',
    drinkOptions: [
      'Vintage Coastline Champagne',
      'Sonoma Pinot Noir / Chardonnay',
      'Sunset Coral Blood-Orange Spritz',
      'Hibiscus Ginger Sea-Breeze (Zero-Proof)',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Sunset Cove Acoustic Serenade',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Celebrating Ten Years of Marriage & Adventure',
  familiesLineTwo: 'With our dearest family & lifelong friends',
  loveStory: [
    {
      id: 'voyage-m1',
      chapter: '01',
      year: '2017',
      title: 'The Harbor Home Island',
      location: 'Our First Cottage Key',
      story:
        'A tiny sunlit cottage with squeaky floorboards, mismatched teacups, and a paper boat folded on our kitchen table the night we unpacked.',
    },
    {
      id: 'voyage-m2',
      chapter: '02',
      year: '2020',
      title: 'Twin Hearts Cove',
      location: 'Big Sur Coastline',
      story:
        'Through quiet seasons and wild horizons, we learned that home is never a place on the map—it is wherever the two of us drop anchor.',
    },
    {
      id: 'voyage-m3',
      chapter: '03',
      year: '2023',
      title: 'Polaroid Postcard Isle',
      location: 'Amalfi & Kyoto',
      story:
        'Dozens of vintage camera rolls, sandy shoes, handwritten scrolls, and late-night laughter gathered from coastlines around the world.',
    },
    {
      id: 'voyage-m4',
      chapter: '04',
      year: '2027',
      title: 'Ten Candles by the Lantern Arch',
      location: 'Cala Serena Beach',
      story:
        'Now our paper boat glides back to shore to celebrate ten luminous years with everyone who sailed beside us along the way.',
    },
  ],
  welcomeEventTitle: 'Golden Hour Pier Aperitivo',
  welcomeEventVenue: 'Driftwood Lantern Deck',
  welcomeEventDate: 'Saturday, 14 August 2027 · 5:30 PM',
  welcomeEventNote: 'Chilled prosecco, sea-salt oysters & acoustic guitar by the surf',
  timeline: [
    {
      id: 'voyage-t1',
      time: '6:00 PM',
      title: 'Sunset Floral Arch Welcome',
      subtitle: 'Paper boat keepsake wishes & coastal sunset cocktails',
    },
    {
      id: 'voyage-t2',
      time: '7:00 PM',
      title: 'Decade Vow Renewal & Toast',
      subtitle: 'Warm speeches beneath the lantern-draped beach canopy',
    },
    {
      id: 'voyage-t3',
      time: '7:45 PM',
      title: 'Candlelit Seaside Feast',
      subtitle: 'Three-course coastal dinner & vintage cellar pairings',
    },
    {
      id: 'voyage-t4',
      time: '9:30 PM',
      title: 'Anniversary Cake & Starlight Dancing',
      subtitle: 'Ten glowing candles, barefoot shore waltz & midnight espresso',
    },
  ],
  dressCodeTitle: 'Coastal Sunset Elegance',
  dressCodeSubtitle:
    'Breezy cocktail attire in sea-glass turquoise, coral blush, warm sand, cream linen, or sunset gold—bring a light wrap for the ocean breeze.',
  stayIntro:
    'Cala Serena Lantern Cove sits minutes from Carmel’s storybook inns, with private shuttle service running all evening.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'voyage-loc-1',
      name: 'L’Auberge Carmel Sanctuary',
      distance: '5 min shuttle to the cove',
      note: 'Courtyard suites & Sunday seaside breakfast with the couple',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=LAuberge+Carmel,+California',
    },
    {
      id: 'voyage-loc-2',
      name: 'Cypress Inn Coastal Retreat',
      distance: '7 min walk to sunset pier',
      note: 'Mediterranean charm, ocean views & valet parking included',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cypress+Inn,+Carmel,+California',
    },
  ],
  giftHeadline: 'Ten years of your love and friendship is the finest treasure.',
  giftNote:
    'No gifts are needed—simply untie our keepsake scroll below to leave a memory note for our 10th anniversary time capsule.',
  giftRegistryLabel: '10-Year Time Capsule & Sailing Fund',
  giftRegistryDetails: 'Keepsake Note: VOYAGE-10 · Handwritten Wishes & Aegean Sail',
};

export const VOYAGE_OF_US_TEMPLATE: InvitationTemplateDefinition = {
  id: VOYAGE_OF_US_TEMPLATE_ID,
  category: 'anniversary',
  name: 'Paper Boat Voyage',
  subtitle: 'Sunset Sea & Keepsake Scroll',
  description:
    'An origami paper boat marked with a crimson heart sails across a glowing turquoise sunset sea past miniature memory islands to a lantern-lit floral arch, unfurling a botanical anniversary scroll—paired with an interactive 3D sailing boat countdown, island-hopping memory archipelago, and untie-the-twine keepsake scroll.',
  collection: 'Anniversary Collection',
  aspectRatio: '9:16',
  palette: VOYAGE_OF_US_PALETTE,
  openingVideoUrl: '/assets/templates/voyage-of-us-paper-boat/opening.mp4',
  openingPosterUrl: '/assets/templates/voyage-of-us-paper-boat/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/voyage-of-us-paper-boat-final-frame/poster.jpg',
  defaultContent: VOYAGE_OF_US_DEFAULT_CONTENT,
};

/* =====================================================================
   2. STAINED HEART CATHEDRAL — PRISMATIC GLASS ANNIVERSARY
   ===================================================================== */
export const STAINED_HEART_TEMPLATE_ID = 'stained-heart-cathedral-prism';

export const STAINED_HEART_PALETTE = {
  primaryBlush: '#9F1D2C',
  dustyRose: '#1D4E9E',
  peach: '#F4E4C8',
  champagneGold: '#DBB25C',
  lightGold: '#F7DF9E',
  ivory: '#1C090D',
  warmCocoa: '#FBF3E4',
  deepRose: '#C93848',
} as const;

export const STAINED_HEART_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: '25 YEARS',
  introStanzaOne: 'Twenty-five luminous years in light & glass —',
  introStanzaTwo: 'celebrate our silver anniversary gala',
  partnerOne: 'CLAIRE',
  partnerTwo: 'JULIAN',
  weddingDate: 'Saturday, 23 October 2027',
  weddingIsoDate: '2027-10-23T19:00:00+00:00',
  weddingTime: '7:00 PM · Candlelit Gala',
  venueName: 'Chapelle Lumière Cloister',
  venueLocation: 'Napa Valley, California',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=St+Helena,+Napa+Valley,+California',
  additionalMessage:
    'Join us beneath vaulted stone arches and jewel-toned stained glass for an unforgettable evening of candlelight, vintage wine, and enduring love.',
  celebrationDetails: 'CLOISTER COCKTAILS · CANDLELIT GALA · STRING QUARTET',
  rsvpDeadline: 'Kindly respond by 1 October 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createAnniversaryRsvpConfig({
    foodLabel: 'Silver Gala Tasting Course',
    foodOptions: [
      'Cabernet-Braised Short Rib & Truffle Purée',
      'Butter-Poached Halibut & Champagne Beurre Blanc',
      'Roasted Duck Breast & Spiced Cherry Glaze',
      'Porcini & Aged Parmesan Tart (V)',
    ],
    drinkLabel: 'Cellar & Sommelier Selection',
    drinkOptions: [
      '2002 Vintage Reserve Champagne',
      'Napa Estate Cabernet Sauvignon',
      'Burgundy Chardonnay Pairing',
      'Spiced Ruby Pomegranate Elixir (Zero-Proof)',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Cathedral Nocturne String Quartet',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Celebrating Twenty-Five Years of Devotion',
  familiesLineTwo: 'Hosted with our children, family & cherished friends',
  loveStory: [
    {
      id: 'prism-m1',
      chapter: '01',
      year: '2002',
      title: 'The Ruby Spark',
      location: 'Autumn in Florence',
      story:
        'A rainy afternoon sheltered beneath arched cloisters, shared espresso, and vows whispered as golden light broke across stone.',
    },
    {
      id: 'prism-m2',
      chapter: '02',
      year: '2010',
      title: 'The Sapphire Horizon',
      location: 'Building Our Family',
      story:
        'Years woven together like leaded glass—deepening in color through every milestone, midnight lullaby, and Sunday dinner table.',
    },
    {
      id: 'prism-m3',
      chapter: '03',
      year: '2019',
      title: 'The Amber Glow',
      location: 'Vineyard Lantern Nights',
      story:
        'Slower mornings, full passports, and the quiet magic of knowing someone’s heart better than your own.',
    },
    {
      id: 'prism-m4',
      chapter: '04',
      year: '2027',
      title: 'The Silver Prism',
      location: 'Chapelle Lumière',
      story:
        'Twenty-five years refracted into ruby passion, sapphire loyalty, and amber warmth—gathered tonight under one candlelit roof.',
    },
  ],
  welcomeEventTitle: 'Candlelit Cloister Champagne Reception',
  welcomeEventVenue: 'The Rose Window Courtyard',
  welcomeEventDate: 'Saturday, 23 October 2027 · 6:30 PM',
  welcomeEventNote: 'Live cello & violin prelude with vintage reserve pours',
  timeline: [
    {
      id: 'prism-t1',
      time: '7:00 PM',
      title: 'Lantern Arrival & Stained-Glass Prelude',
      subtitle: 'Velvet welcome salon, champagne flutes & acoustic strings',
    },
    {
      id: 'prism-t2',
      time: '7:45 PM',
      title: 'Silver Anniversary Blessing & Toasts',
      subtitle: 'Candlelit speeches beneath the illuminated heart window',
    },
    {
      id: 'prism-t3',
      time: '8:30 PM',
      title: 'Four-Course Vineyard Gala Dinner',
      subtitle: 'Curated estate wines & seasonal culinary pairings',
    },
    {
      id: 'prism-t4',
      time: '10:15 PM',
      title: 'Midnight Waltz & Velvet Lounge',
      subtitle: 'First dance reprised, espresso martinis & warm petit fours',
    },
  ],
  dressCodeTitle: 'Black Tie & Jewel-Tone Velvet',
  dressCodeSubtitle:
    'Evening gowns and tuxedos inspired by stained glass: ruby crimson, royal sapphire, burnished gold, emerald, or midnight noir.',
  stayIntro:
    'Private car service connects Chapelle Lumière with St. Helena’s historic vineyard estates throughout the evening.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'prism-loc-1',
      name: 'Meadowood Napa Valley Estate',
      distance: '6 min private transfer',
      note: 'Woodland cottages & Sunday farewell brunch on the terrace',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Meadowood+Napa+Valley,+California',
    },
    {
      id: 'prism-loc-2',
      name: 'Alila Napa Valley Sanctuary',
      distance: '4 min from the cloister',
      note: 'Vineyard-view balconies & late-night fireplace lounge',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alila+Napa+Valley,+California',
    },
  ],
  giftHeadline: 'Your presence beneath the lanterns is our greatest silver gift.',
  giftNote:
    'Should you wish to leave a tribute, break the golden heart wax seal below to view our anniversary foundation & guestbook note.',
  giftRegistryLabel: '25th Anniversary Arts & Music Scholarship Tribute',
  giftRegistryDetails: 'Tribute Note: PRISM-25 · Supporting Young String Musicians',
};

export const STAINED_HEART_TEMPLATE: InvitationTemplateDefinition = {
  id: STAINED_HEART_TEMPLATE_ID,
  category: 'anniversary',
  name: 'Stained Heart Cathedral',
  subtitle: 'Prismatic Glass & Velvet Wax Seal',
  description:
    'Floating ruby, sapphire, and amber gemstones assemble into a glowing stained-glass heart window, casting prismatic sunbeams across a gold-bordered parchment sealed in golden wax—featuring an interactive 3D stained-glass rosette light shifter, 3D flipping cathedral lancet chapters, and a breakable golden heart wax-seal letter.',
  collection: 'Anniversary Collection',
  aspectRatio: '9:16',
  palette: STAINED_HEART_PALETTE,
  openingVideoUrl: '/assets/templates/stained-heart-cathedral-prism/opening.mp4',
  openingPosterUrl: '/assets/templates/stained-heart-cathedral-prism/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/stained-heart-cathedral-prism-final-frame/poster.jpg',
  defaultContent: STAINED_HEART_DEFAULT_CONTENT,
};

export const ANNIVERSARY_TEMPLATES: readonly InvitationTemplateDefinition[] = [
  VOYAGE_OF_US_TEMPLATE,
  STAINED_HEART_TEMPLATE,
];
