import type {
  InvitationContent,
  InvitationTemplateDefinition,
  RsvpFormConfig,
} from '../../types/invitation';

function createBirthdayRsvpConfig(
  overrides: Partial<RsvpFormConfig> = {},
): RsvpFormConfig {
  return {
    collectGuestNames: true,
    foodEnabled: true,
    foodLabel: 'Party Treat / Meal Pick',
    foodOptions: [
      'Signature Chocolate Ganache Cake',
      'Vanilla Bean Berry Tart',
      'Savory Slider & Truffle Fries',
      'Artisanal Plant-Based Platter',
    ],
    drinkEnabled: true,
    drinkLabel: 'Party Drink Choice',
    drinkOptions: [
      'Sparkling Berry Mocktail',
      'Signature Birthday Spritz',
      'Craft Soda & Lemonade',
      'Iced Matcha / Espresso Bar',
    ],
    dietaryEnabled: true,
    dietaryLabel: 'Allergies & Dietary Notes',
    dietaryOptions: [
      'Nut-Free',
      'Gluten-Free',
      'Dairy-Free',
      'Vegetarian',
      'Vegan',
    ],
    songRequestEnabled: true,
    songRequestLabel: 'Birthday Playlist Song Request',
    messageEnabled: true,
    messageLabel: 'Write a Birthday Wish',
    customFields: [
      {
        id: 'party-activity',
        label: 'Joining the Cake Cutting & Toast?',
        type: 'choice',
        scope: 'party',
        options: ['Count us in!', 'Arriving a little later'],
      },
    ],
    ...overrides,
  };
}

/* =====================================================================
   1. SUGAR ATELIER — CAKE FACTORY BIRTHDAY
   ===================================================================== */
export const SUGAR_ATELIER_TEMPLATE_ID = 'sugar-atelier-cake-factory';

export const SUGAR_ATELIER_PALETTE = {
  primaryBlush: '#F4A7B9',
  dustyRose: '#D66B88',
  peach: '#FCE3EA',
  champagneGold: '#D8A24A',
  lightGold: '#F7DDB0',
  ivory: '#FFF8F2',
  warmCocoa: '#452016',
  deepRose: '#B8385E',
} as const;

export const SUGAR_ATELIER_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: '21ST',
  introStanzaOne: 'Sprinkles, ribbons & a cherry on top —',
  introStanzaTwo: 'come celebrate a sweet new chapter!',
  partnerOne: 'CLARA',
  partnerTwo: 'TURNS 21',
  weddingDate: 'Saturday, 18 July 2027',
  weddingIsoDate: '2027-07-18T18:30:00+00:00',
  weddingTime: '6:30 PM · Sweet Soirée',
  venueName: 'Maison Sucre Conservatory',
  venueLocation: 'SoHo, New York',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=SoHo,+New+York',
  additionalMessage:
    'An enchanted patisserie evening of towering cakes, sparkling toasts, and sweet surprises.',
  celebrationDetails: 'CAKE BAR · CANDLE WISHES · DESSERT DISCO',
  rsvpDeadline: 'Kindly RSVP by 1 July 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Patisserie Cake & Tasting Pick',
    foodOptions: [
      'Triple Chocolate Ganache Slice',
      'Strawberry Chantilly Shortcake',
      'Salted Caramel Macaron Box',
      'Vegan Berry Financier',
    ],
    drinkLabel: 'Dessert Bar Pour',
    drinkOptions: [
      'Pink Champagne Float',
      'Rose Lychee Fizz (Zero-Proof)',
      'Vanilla Cold Brew Martini',
      'Sparkling Elderflower Soda',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Sugar Atelier Music Box Waltz',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Hosted with love by Clara & Best Friends',
  familiesLineTwo: 'Bring your biggest wish & sweetest smile',
  loveStory: [
    {
      id: 'sugar-m1',
      chapter: '01',
      year: 'CHAPTER 01',
      title: 'The Frosting Station',
      location: 'Main Conveyor Bar',
      story:
        'Start the night by piping your own miniature cupcake topper with spun sugar ribbons, gold leaf, and pastel confetti.',
    },
    {
      id: 'sugar-m2',
      chapter: '02',
      year: 'CHAPTER 02',
      title: 'Golden Candle Toast',
      location: 'Velvet Ribbon Salon',
      story:
        'Gather around the three-tier cherry ganache cake as twenty-one sparkling candles light up the conservatory for the big wish.',
    },
    {
      id: 'sugar-m3',
      chapter: '03',
      year: 'CHAPTER 03',
      title: 'Confetti Sugar Rush',
      location: 'Glasshouse Dancefloor',
      story:
        'DJ sets, polaroid keepsake strips, and warm chocolate-dipped churros served straight off the midnight trolley.',
    },
  ],
  welcomeEventTitle: 'Pre-Party Macaron & Espresso Hour',
  welcomeEventVenue: 'The Pink Marble Balcony',
  welcomeEventDate: 'Saturday, 18 July 2027 · 6:00 PM',
  welcomeEventNote: 'Early arrivals enjoy fresh pistachio macarons & welcome bubbles',
  timeline: [
    {
      id: 'sugar-t1',
      time: '6:30 PM',
      title: 'Doors Open & Pink Carpet',
      subtitle: 'Welcome cotton-candy spritzes & pastel photo booth',
    },
    {
      id: 'sugar-t2',
      time: '7:30 PM',
      title: 'Patisserie Grazing Feast',
      subtitle: 'Savory brioche sliders, truffle bites & champagne tower',
    },
    {
      id: 'sugar-t3',
      time: '8:45 PM',
      title: 'Make a Wish & Cake Cutting',
      subtitle: 'Twenty-one candles, cherry ganache cake & birthday cheers',
    },
    {
      id: 'sugar-t4',
      time: '9:30 PM',
      title: 'Confetti Dancefloor',
      subtitle: 'Non-stop pop classics, sweet favors & late-night gelato',
    },
  ],
  dressCodeTitle: 'Pastel Patisserie Chic',
  dressCodeSubtitle:
    'Playful cocktail attire in blush pink, cream silk, berry velvet, buttercream gold, or chocolate brown.',
  stayIntro:
    'Easy valet arrival right outside Maison Sucre Conservatory, with nearby boutique stays for out-of-town friends.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'sugar-loc-1',
      name: 'Crosby Street Hotel',
      distance: '4 min walk from the party',
      note: 'Cozy rooms & late Sunday brunch just around the corner',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Crosby+Street+Hotel,+New+York',
    },
    {
      id: 'sugar-loc-2',
      name: 'Mercer Garage & Ride Drop-Off',
      distance: '1 min from entrance',
      note: 'Dedicated rideshare drop-off lane directly in front of the pink awning',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mercer+Street,+SoHo,+New+York',
    },
  ],
  giftHeadline: 'Your presence at the cake table is the sweetest gift of all.',
  giftNote:
    'If you want to drop a birthday wish or peek at Clara’s curated wish-list box, tap the ribbon below to open it.',
  giftRegistryLabel: 'Clara’s 21st Wish-List & Travel Jar',
  giftRegistryDetails: 'Wish-List Note: CLARA-21-ATELIER · Books, Vinyl & Paris Fund',
};

export const SUGAR_ATELIER_TEMPLATE: InvitationTemplateDefinition = {
  id: SUGAR_ATELIER_TEMPLATE_ID,
  category: 'birthday',
  name: 'Sugar Atelier',
  subtitle: 'Patisserie Cake Factory',
  description:
    'A whimsical pastel cake conveyor pipes chocolate ganache, drops a glossy cherry, and lights birthday candles before raising a ribbon-crowned invitation card—complete with an interactive 3D blow-out-the-candles cake and bakery wish box.',
  collection: 'Birthday Collection',
  aspectRatio: '9:16',
  palette: SUGAR_ATELIER_PALETTE,
  openingVideoUrl: '/assets/templates/sugar-atelier-cake-factory/opening.mp4',
  openingPosterUrl: '/assets/templates/sugar-atelier-cake-factory/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/sugar-atelier-cake-factory-final-frame/poster.jpg',
  defaultContent: SUGAR_ATELIER_DEFAULT_CONTENT,
};

/* =====================================================================
   2. RETRO MIXTAPE — VINYL LOUNGE BIRTHDAY
   ===================================================================== */
export const RETRO_MIXTAPE_TEMPLATE_ID = 'retro-mixtape-vinyl-party';

export const RETRO_MIXTAPE_PALETTE = {
  primaryBlush: '#2A8C91',
  dustyRose: '#E27332',
  peach: '#F4DFC0',
  champagneGold: '#F3B552',
  lightGold: '#FCE3B2',
  ivory: '#FAF1DC',
  warmCocoa: '#1E1510',
  deepRose: '#C8561F',
} as const;

export const RETRO_MIXTAPE_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'VOL. 25',
  introStanzaOne: 'SIDE A · PRESS PLAY FOR',
  introStanzaTwo: 'vinyl grooves, warm lights & midnight cake',
  partnerOne: 'MAYA',
  partnerTwo: 'MIXTAPE 25',
  weddingDate: 'Friday, 27 August 2027',
  weddingIsoDate: '2027-08-27T20:00:00+00:00',
  weddingTime: '8:00 PM · Doors & Vinyl Spin',
  venueName: 'The Velvet Groove Loft',
  venueLocation: 'Silver Lake, Los Angeles',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Silver+Lake,+Los+Angeles',
  additionalMessage:
    'Drop the needle on quarter-century memories—analog cocktails, live vinyl sets, and your favorite tracks.',
  celebrationDetails: 'LIVE VINYL DJ · MIXTAPE BAR · MIDNIGHT TOAST',
  rsvpDeadline: 'Drop your RSVP by 10 August 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 5,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Late-Night Loft Bites',
    foodOptions: [
      'Wood-Fired Truffle Flatbread',
      'Crispy Nashville Hot Sliders',
      'Loaded Avocado Street Tacos (V)',
      'Warm Churro & Fudge Sundae',
    ],
    drinkLabel: 'Listening Bar Pour',
    drinkOptions: [
      'Tangerine Old Fashioned',
      'Teal Lagoon Gin Fizz',
      'Yuzu Ginger Mule (Zero-Proof)',
      'Craft Vinyl Lager',
    ],
    songRequestLabel: 'Add Your Track to Maya’s Birthday Mixtape',
  }),
  musicEnabled: true,
  musicTitle: 'Analog Groove Session',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Executive Produced by Maya & Crew',
  familiesLineTwo: 'Recorded Live in Hi-Fi Stereo',
  loveStory: [
    {
      id: 'mix-m1',
      chapter: '01',
      year: 'TRACK 01',
      title: 'Golden Hour Vinyl Warm-Up',
      location: 'Analog Turntable Corner',
      story:
        'Browse Maya’s crate of 70s soul, 90s R&B, and indie classics—pick a sleeve and hand it to the booth for our opening hour.',
    },
    {
      id: 'mix-m2',
      chapter: '02',
      year: 'TRACK 02',
      title: 'The Custom Cassette Wall',
      location: 'Neon Booth Lounge',
      story:
        'Write a birthday dedication on a blank teal cassette J-card and snap an instant studio portrait to take home.',
    },
    {
      id: 'mix-m3',
      chapter: '03',
      year: 'TRACK 03',
      title: 'Side B Midnight Encore',
      location: 'Main Listening Floor',
      story:
        'Sparklers, tiramisu birthday cake, and a full-volume singalong countdown straight into year twenty-five.',
    },
  ],
  welcomeEventTitle: 'Soundcheck & Rooftop Sunset Vinyl',
  welcomeEventVenue: 'Loft Terrace Listening Deck',
  welcomeEventDate: 'Friday, 27 August 2027 · 7:30 PM',
  welcomeEventNote: 'Early crate-digging, sunset polaroids & chilled aperitifs',
  timeline: [
    {
      id: 'mix-t1',
      time: '8:00 PM',
      title: 'Track 01 · Needle Drop & Cocktails',
      subtitle: 'Warm soul grooves, retro snacks & custom mixtape bar',
    },
    {
      id: 'mix-t2',
      time: '9:15 PM',
      title: 'Track 02 · Live Vinyl Set',
      subtitle: 'All-vinyl disco, funk & throwback anthems on twin turntables',
    },
    {
      id: 'mix-t3',
      time: '10:30 PM',
      title: 'Track 03 · Cake & Quarter-Century Toast',
      subtitle: 'Candles, champagne pop & group studio photo',
    },
    {
      id: 'mix-t4',
      time: '11:00 PM',
      title: 'Track 04 · Side B Afterhours',
      subtitle: 'Guest song requests & nonstop dancefloor energy',
    },
  ],
  dressCodeTitle: 'Retro Analog Cool',
  dressCodeSubtitle:
    '70s–90s listening-lounge style: burnt tangerine, vintage teal, denim, leather jackets, satin shirts, or bold sunglasses.',
  stayIntro:
    'Street & valet parking right beside Sunset Junction, plus great neighborhood stays minutes away.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'mix-loc-1',
      name: 'Silver Lake Pool & Inn',
      distance: '5 min walk from the loft',
      note: 'Mid-century boutique rooms & poolside morning coffee',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Silver+Lake+Pool+and+Inn,+Los+Angeles',
    },
    {
      id: 'mix-loc-2',
      name: 'Sunset Junction Valet',
      distance: 'Directly outside entrance',
      note: 'Complimentary validated valet for all birthday guests',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sunset+Junction,+Los+Angeles',
    },
  ],
  giftHeadline: 'Bring your best dance move and a song for the turntable.',
  giftNote:
    'Want to leave a vinyl record or contribute to Maya’s Tokyo record-shop trip? Flip the cassette deck below.',
  giftRegistryLabel: 'Vinyl Wish-List & Tokyo Crate Fund',
  giftRegistryDetails: 'Liner Note: MAYA-VOL25 · Favorite Vinyls & Studio Gear',
};

export const RETRO_MIXTAPE_TEMPLATE: InvitationTemplateDefinition = {
  id: RETRO_MIXTAPE_TEMPLATE_ID,
  category: 'birthday',
  name: 'Retro Mixtape',
  subtitle: 'Hi-Fi Vinyl & Cassette Lounge',
  description:
    'A teal cassette slides into a glowing vintage tape deck, pulses with neon equalizers, and unfolds a waveform liner-note card in front of spinning vinyl—paired with a 3D turntable countdown and flippable Side A / Side B cassette chapters.',
  collection: 'Birthday Collection',
  aspectRatio: '9:16',
  palette: RETRO_MIXTAPE_PALETTE,
  openingVideoUrl: '/assets/templates/retro-mixtape-vinyl-party/opening.mp4',
  openingPosterUrl: '/assets/templates/retro-mixtape-vinyl-party/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/retro-mixtape-vinyl-party-final-frame/poster.jpg',
  defaultContent: RETRO_MIXTAPE_DEFAULT_CONTENT,
};

/* =====================================================================
   3. COSMIC ORBIT — GALAXY HOLOGRAM BASH
   ===================================================================== */
export const COSMIC_ORBIT_TEMPLATE_ID = 'cosmic-orbit-galaxy-bash';

export const COSMIC_ORBIT_PALETTE = {
  primaryBlush: '#7C2AE8',
  dustyRose: '#E639B5',
  peach: '#26144A',
  champagneGold: '#38E8FF',
  lightGold: '#9AF6FF',
  ivory: '#0B061D',
  warmCocoa: '#F4F7FF',
  deepRose: '#E639B5',
} as const;

export const COSMIC_ORBIT_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'ORBIT 18',
  introStanzaOne: 'INCOMING TRANSMISSION · MISSION',
  introStanzaTwo: 'blast off for neon beats & zero-gravity vibes',
  partnerOne: 'NOVA',
  partnerTwo: 'LEVEL 18',
  weddingDate: 'Saturday, 11 September 2027',
  weddingIsoDate: '2027-09-11T19:30:00+00:00',
  weddingTime: '7:30 PM · Ignition Sequence',
  venueName: 'Skyline Observatory Dome',
  venueLocation: 'Austin, Texas',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Downtown+Austin,+Texas',
  additionalMessage:
    'Step into a luminous galaxy lounge with laser constellations, cosmic mocktails, and holographic photo portals.',
  celebrationDetails: 'LASER DOME · STARDUST BAR · ORBITAL BEATS',
  rsvpDeadline: 'Confirm launch manifest by 28 August 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Galactic Fuel Station',
    foodOptions: [
      'Meteorite Bao Buns & Crispy Fries',
      'Nebula Galaxy Mirror-Glaze Cake',
      'Starlight Margherita Pizza Slices',
      'Plant-Powered Cosmic Bowl (V)',
    ],
    drinkLabel: 'Zero-Gravity Elixir',
    drinkOptions: [
      'Color-Changing Butterfly Nebula Fizz',
      'Electric Cyan Citrus Punch',
      'Blackberry Stardust Soda',
      'Sparkling Lunar Water',
    ],
    songRequestLabel: 'Drop a Track for the Galaxy DJ Set',
  }),
  musicEnabled: true,
  musicTitle: 'Cosmic Orbit Synthwave Pulse',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Mission Control · Hosted by Nova’s Crew',
  familiesLineTwo: 'Clear skies & neon energy required',
  loveStory: [
    {
      id: 'cos-m1',
      chapter: '01',
      year: 'SECTOR 01',
      title: 'Hologram Portal Entry',
      location: 'North Launch Tunnel',
      story:
        'Walk through synchronized cyan & magenta light rings to scan your boarding pass and snap a 360° slow-motion orbit clip.',
    },
    {
      id: 'cos-m2',
      chapter: '02',
      year: 'SECTOR 02',
      title: 'Stardust Mirror-Glaze Cake',
      location: 'Planetary Center Stage',
      story:
        'Watch dry-ice nebula clouds roll across the dessert table as Nova cuts the glowing galaxy cake beneath the dome projections.',
    },
    {
      id: 'cos-m3',
      chapter: '03',
      year: 'SECTOR 03',
      title: 'Hyperdrive Dancefloor',
      location: 'Main Starlight Arena',
      story:
        'Live electronic DJ, glowing LED wristbands synced to the beat, and midnight confetti comets.',
    },
  ],
  welcomeEventTitle: 'Stargazing Rooftop Pre-Launch',
  welcomeEventVenue: 'Observatory Upper Deck',
  welcomeEventDate: 'Saturday, 11 September 2027 · 7:00 PM',
  welcomeEventNote: 'Telescope sky viewing & glowing nebula welcome drinks',
  timeline: [
    {
      id: 'cos-t1',
      time: '7:30 PM',
      title: 'T-Minus 0 · Boarding & Light Tunnel',
      subtitle: 'Collect glowing wristbands & color-shifting nebula drinks',
    },
    {
      id: 'cos-t2',
      time: '8:30 PM',
      title: 'Orbit Phase · Street Bites & Arcade',
      subtitle: 'Neon air hockey, 360° galaxy booth & cosmic fuel stations',
    },
    {
      id: 'cos-t3',
      time: '9:45 PM',
      title: 'Supernova · Cake & Level 18 Toast',
      subtitle: 'Sparkler countdown, wish hologram & group launch photo',
    },
    {
      id: 'cos-t4',
      time: '10:15 PM',
      title: 'Warp Speed · Midnight Laser Set',
      subtitle: 'Full dome starlight visuals & nonstop synth-pop finale',
    },
  ],
  dressCodeTitle: 'Neon Cosmic & Metallic Glow',
  dressCodeSubtitle:
    'Bring the starlight: iridescent silver, midnight black, electric cyan, neon magenta, or futuristic street glam.',
  stayIntro:
    'Easy rideshare drop-off at the Observatory South Plaza, with skyline hotels right down the avenue.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'cos-loc-1',
      name: 'Observatory South Launch Pad',
      distance: 'Main entrance drop-off',
      note: 'Free guest parking deck on Level 2 with direct elevator to the dome',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Downtown+Austin,+Texas',
    },
    {
      id: 'cos-loc-2',
      name: 'W Austin Skyline Suites',
      distance: '6 min ride from venue',
      note: 'Stylish downtown hub for friends flying in for the weekend',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=W+Austin,+Texas',
    },
  ],
  giftHeadline: 'Your energy in our orbit is the brightest gift in the galaxy.',
  giftNote:
    'If you’d like to beam over a birthday surprise, tap the holographic transmission core below.',
  giftRegistryLabel: 'Nova’s Level 18 Gear & College Tech Fund',
  giftRegistryDetails: 'Transmission Code: NOVA-ORBIT-18 · Camera & Music Fund',
};

export const COSMIC_ORBIT_TEMPLATE: InvitationTemplateDefinition = {
  id: COSMIC_ORBIT_TEMPLATE_ID,
  category: 'birthday',
  name: 'Cosmic Orbit',
  subtitle: 'Neon Galaxy & Hologram HUD',
  description:
    'A luminous ringed planet expands across deep nebula space before beaming up a glowing cyan holographic screen—featuring a 3D spinning orbital countdown, interactive star-wish hologram deck, and futuristic mission timeline.',
  collection: 'Birthday Collection',
  aspectRatio: '9:16',
  palette: COSMIC_ORBIT_PALETTE,
  openingVideoUrl: '/assets/templates/cosmic-orbit-galaxy-bash/opening.mp4',
  openingPosterUrl: '/assets/templates/cosmic-orbit-galaxy-bash/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/cosmic-orbit-galaxy-bash-final-frame/poster.jpg',
  defaultContent: COSMIC_ORBIT_DEFAULT_CONTENT,
};

/* =====================================================================
   4. JUNGLE SAFARI — EXPEDITION BIRTHDAY
   ===================================================================== */
export const JUNGLE_SAFARI_TEMPLATE_ID = 'jungle-safari-expedition';

export const JUNGLE_SAFARI_PALETTE = {
  primaryBlush: '#3D7A44',
  dustyRose: '#DF4B32',
  peach: '#F7E7C8',
  champagneGold: '#E89B2D',
  lightGold: '#FCE3A9',
  ivory: '#FFF9EE',
  warmCocoa: '#3B2311',
  deepRose: '#215B33',
} as const;

export const JUNGLE_SAFARI_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'WILD 5',
  introStanzaOne: 'GRAB YOUR EXPLORER HAT!',
  introStanzaTwo: 'join our wild safari adventure & cake hunt',
  partnerOne: 'LEO',
  partnerTwo: 'TURNS 5',
  weddingDate: 'Sunday, 24 October 2027',
  weddingIsoDate: '2027-10-24T14:00:00+00:00',
  weddingTime: '2:00 PM – 5:30 PM',
  venueName: 'Emerald Canopy Adventure Park',
  venueLocation: 'San Diego, California',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Balboa+Park,+San+Diego,+California',
  additionalMessage:
    'Roaring good fun with safari treasure maps, animal face painting, and jungle cupcakes under sunny palms!',
  celebrationDetails: 'SAFARI TREASURE HUNT · ANIMAL CRAFTS · ROARING CAKE',
  rsvpDeadline: 'Please RSVP by 10 October 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Explorer Picnic Box',
    foodOptions: [
      'Lion Paw Mini Burgers & Fruit',
      'Safari Chicken Tenders & Waffle Fries',
      'Jungle Veggie & Cheese Bento (V)',
      'Tropical Fruit & Banana Muffin Pack',
    ],
    drinkLabel: 'Basecamp Refreshment',
    drinkOptions: [
      'Mango Pineapple Jungle Juice',
      'Fresh Strawberry Lemonade',
      'Organic Apple Juice Box',
      'Iced Honey Mint Tea (For Grown-Ups)',
    ],
    songRequestLabel: 'Favorite Kid-Friendly Party Song',
    customFields: [
      {
        id: 'explorer-hat',
        label: 'Need a Safari Explorer Hat & Binoculars Kit?',
        type: 'choice',
        scope: 'guest',
        options: ['Yes, reserve a kid kit!', 'Adult guest (no kit needed)'],
      },
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Sunny Canopy Safari Adventure',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Hosted by Leo’s Parents, Hannah & Daniel',
  familiesLineTwo: 'Siblings & family explorers warmly welcome!',
  loveStory: [
    {
      id: 'saf-m1',
      chapter: '01',
      year: 'STOP 01',
      title: 'Macaw Feather Welcome',
      location: 'Bamboo Basecamp Gate',
      story:
        'Every young explorer checks in for a khaki pith helmet, toy binoculars, and their very own stamped safari trail map.',
    },
    {
      id: 'saf-m2',
      chapter: '02',
      year: 'STOP 02',
      title: 'The Great Paw-Print Hunt',
      location: 'Sunny Palm Meadow',
      story:
        'Follow golden paw prints through the garden to find friendly elephant, lion, giraffe, and zebra stickers for a prize chest.',
    },
    {
      id: 'saf-m3',
      chapter: '03',
      year: 'STOP 03',
      title: 'Roaring Birthday Cake',
      location: 'Treehouse Picnic Pavilion',
      story:
        'Sing Happy Birthday under fluttering butterflies with jungle cupcakes, tropical fruit skewers, and explorer goodie bags.',
    },
  ],
  welcomeEventTitle: 'Explorer Gear Check-In & Face Painting',
  welcomeEventVenue: 'Treehouse Shade Pavilion',
  welcomeEventDate: 'Sunday, 24 October 2027 · 2:00 PM',
  welcomeEventNote: 'Safari hats, animal stickers & cool mango lemonade on arrival',
  timeline: [
    {
      id: 'saf-t1',
      time: '2:00 PM',
      title: 'Basecamp Check-In & Explorer Hats',
      subtitle: 'Safari vest station, face painting & jungle photo jeep',
    },
    {
      id: 'saf-t2',
      time: '2:45 PM',
      title: 'Wild Paw-Print Treasure Hunt',
      subtitle: 'Interactive garden trail with animal clue cards & prizes',
    },
    {
      id: 'saf-t3',
      time: '3:45 PM',
      title: 'Safari Picnic & Jungle Storytelling',
      subtitle: 'Explorer lunch boxes, tropical juice & friendly puppet show',
    },
    {
      id: 'saf-t4',
      time: '4:30 PM',
      title: 'Roaring 5th Birthday Cake & Piñata',
      subtitle: 'Blow out five candles, lion piñata & explorer favor backpacks',
    },
  ],
  dressCodeTitle: 'Sunny Safari Playwear',
  dressCodeSubtitle:
    'Comfy play clothes & sneakers for running! Khaki, leafy green, sunny yellow, terracotta orange, or fun animal prints.',
  stayIntro:
    'Free family parking right beside the Emerald Canopy Pavilion with stroller-friendly garden paths all the way in.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'saf-loc-1',
      name: 'Canopy North Family Parking',
      distance: '2 min stroller walk to pavilion',
      note: 'Reserved shade spots right next to the bamboo arch entrance',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Balboa+Park,+San+Diego,+California',
    },
    {
      id: 'saf-loc-2',
      name: 'Picnic Meadow Rest & Snack Tent',
      distance: 'Inside basecamp grounds',
      note: 'Shaded seating, iced coffee bar & changing station for parents',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Balboa+Park,+San+Diego,+California',
    },
  ],
  giftHeadline: 'Celebrating with Leo’s favorite friends is the best adventure!',
  giftNote:
    'No gifts required—if you’d like ideas, tap the wooden explorer trunk below to peek at Leo’s favorite books & wildlife toys.',
  giftRegistryLabel: 'Leo’s 5th Birthday Adventure Wish-List',
  giftRegistryDetails: 'Wish-List Note: LEO-SAFARI-5 · Picture Books, Lego & Zoo Pass',
};

export const JUNGLE_SAFARI_TEMPLATE: InvitationTemplateDefinition = {
  id: JUNGLE_SAFARI_TEMPLATE_ID,
  category: 'birthday',
  name: 'Jungle Safari',
  subtitle: 'Wild Expedition & Animal Scroll',
  description:
    'A sunny safari jeep rolls past smiling jungle friends while a scarlet macaw delivers an orange-ribboned parchment scroll decorated with animal stickers—paired with a 3D Safari Sticker Passport, spinning explorer compass countdown, and interactive treasure trunk.',
  collection: 'Birthday Collection',
  aspectRatio: '9:16',
  palette: JUNGLE_SAFARI_PALETTE,
  openingVideoUrl: '/assets/templates/jungle-safari-expedition/opening.mp4',
  openingPosterUrl: '/assets/templates/jungle-safari-expedition/poster.jpg',
  finalBloomFrameUrl: '/assets/templates/jungle-safari-expedition-final-frame/poster.jpg',
  defaultContent: JUNGLE_SAFARI_DEFAULT_CONTENT,
};

export const BIRTHDAY_TEMPLATES: readonly InvitationTemplateDefinition[] = [
  SUGAR_ATELIER_TEMPLATE,
  RETRO_MIXTAPE_TEMPLATE,
  COSMIC_ORBIT_TEMPLATE,
  JUNGLE_SAFARI_TEMPLATE,
];
