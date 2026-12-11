import type {
  EditSectionId,
  InvitationTemplateDefinition,
} from '../types/invitation';
import {
  AQUA_BLOOM_ARTWORK_ASSETS,
  AQUA_BLOOM_TEMPLATE_ID,
  ARCANA_OF_TWO_ARTWORK_ASSETS,
  ARCANA_OF_TWO_TEMPLATE_ID,
  AZURE_HORIZON_ARTWORK_ASSETS,
  AZURE_HORIZON_TEMPLATE_ID,
  CHATEAU_GATES_ARTWORK_ASSETS,
  CHATEAU_GATES_TEMPLATE_ID,
  DOVE_DISPATCH_ARTWORK_ASSETS,
  DOVE_DISPATCH_TEMPLATE_ID,
  EMERALD_IRIS_ARTWORK_ASSETS,
  EMERALD_IRIS_TEMPLATE_ID,
  GILDED_KEEPSAKE_ARTWORK_ASSETS,
  GILDED_KEEPSAKE_TEMPLATE_ID,
  GRAND_OVERTURE_ARTWORK_ASSETS,
  GRAND_OVERTURE_TEMPLATE_ID,
  HARMONIA_SONATA_ARTWORK_ASSETS,
  HARMONIA_SONATA_TEMPLATE_ID,
  LANTERN_LOTUS_ARTWORK_ASSETS,
  LANTERN_LOTUS_TEMPLATE_ID,
  LILAC_LUMIERE_ARTWORK_ASSETS,
  LILAC_LUMIERE_TEMPLATE_ID,
  LUMIERE_CINEMA_ARTWORK_ASSETS,
  LUMIERE_CINEMA_TEMPLATE_ID,
  PETAL_ATELIER_TEMPLATE_ID,
  PETAL_ATELIER_WATERCOLOR_ASSETS,
  RIAD_ZELLIGE_ARTWORK_ASSETS,
  RIAD_ZELLIGE_TEMPLATE_ID,
  SAHARA_SOLSTICE_ARTWORK_ASSETS,
  SAHARA_SOLSTICE_TEMPLATE_ID,
  VELVET_SOLITAIRE_ARTWORK_ASSETS,
  VELVET_SOLITAIRE_TEMPLATE_ID,
} from './wedding/registry';

export interface EditableImageSlot {
  /** Key used in content.customImages (or 'cover' for customCoverImage) */
  key: string;
  label: string;
  description: string;
  defaultUrl: string;
  section: EditSectionId;
  isCover?: boolean;
  /** True when the slot is an optional photo frame added to chapter sections */
  isOptionalSlot?: boolean;
}

const WEDDING_ARTWORK_SLOTS: Record<string, EditableImageSlot[]> = {
  [PETAL_ATELIER_TEMPLATE_ID]: [
    {
      key: PETAL_ATELIER_WATERCOLOR_ASSETS.villaComo,
      label: 'Venue & Countdown Artwork',
      description: 'Featured watercolor frame in Countdown & Venue section',
      defaultUrl: PETAL_ATELIER_WATERCOLOR_ASSETS.villaComo,
      section: 'countdown',
    },
    {
      key: PETAL_ATELIER_WATERCOLOR_ASSETS.aperitivo,
      label: 'Welcome Celebration Image',
      description: 'Editorial artwork beside Welcome Aperitivo details',
      defaultUrl: PETAL_ATELIER_WATERCOLOR_ASSETS.aperitivo,
      section: 'welcome',
    },
    {
      key: PETAL_ATELIER_WATERCOLOR_ASSETS.dressCode,
      label: 'Dress Code Illustration',
      description: 'Style palette image in the Attire chapter',
      defaultUrl: PETAL_ATELIER_WATERCOLOR_ASSETS.dressCode,
      section: 'attire',
    },
    {
      key: PETAL_ATELIER_WATERCOLOR_ASSETS.lakeHotel,
      label: 'Travel & Stay Image',
      description: 'Hotel & destination visual in the Stay chapter',
      defaultUrl: PETAL_ATELIER_WATERCOLOR_ASSETS.lakeHotel,
      section: 'stay',
    },
    {
      key: PETAL_ATELIER_WATERCOLOR_ASSETS.floralCrest,
      label: 'Floral Crest Emblem',
      description: 'Decorative crest motif on the invitation card',
      defaultUrl: PETAL_ATELIER_WATERCOLOR_ASSETS.floralCrest,
      section: 'story',
    },
  ],
  [GILDED_KEEPSAKE_TEMPLATE_ID]: [
    {
      key: GILDED_KEEPSAKE_ARTWORK_ASSETS.coupleGarden,
      label: 'Couple Portrait',
      description: 'Featured couple photograph in the Countdown section',
      defaultUrl: GILDED_KEEPSAKE_ARTWORK_ASSETS.coupleGarden,
      section: 'countdown',
    },
    {
      key: GILDED_KEEPSAKE_ARTWORK_ASSETS.parisBookshop,
      label: 'Love Story Photo',
      description: 'Editorial photo inside the Love Story chapter',
      defaultUrl: GILDED_KEEPSAKE_ARTWORK_ASSETS.parisBookshop,
      section: 'story',
    },
    {
      key: GILDED_KEEPSAKE_ARTWORK_ASSETS.conservatorySoiree,
      label: 'Welcome Soirée Photo',
      description: 'Photo banner in the Welcome Event section',
      defaultUrl: GILDED_KEEPSAKE_ARTWORK_ASSETS.conservatorySoiree,
      section: 'welcome',
    },
    {
      key: GILDED_KEEPSAKE_ARTWORK_ASSETS.heirloomAttire,
      label: 'Attire Lookbook Photo',
      description: 'Visual guide in the Dress Code section',
      defaultUrl: GILDED_KEEPSAKE_ARTWORK_ASSETS.heirloomAttire,
      section: 'attire',
    },
    {
      key: GILDED_KEEPSAKE_ARTWORK_ASSETS.versaillesEstate,
      label: 'Estate Stay Photo',
      description: 'Accommodation view in Travel & Stay',
      defaultUrl: GILDED_KEEPSAKE_ARTWORK_ASSETS.versaillesEstate,
      section: 'stay',
    },
    {
      key: GILDED_KEEPSAKE_ARTWORK_ASSETS.keepsakeDoorsFront,
      label: 'Keepsake Doors Artwork',
      description: 'Interactive 3D keepsake box front panel',
      defaultUrl: GILDED_KEEPSAKE_ARTWORK_ASSETS.keepsakeDoorsFront,
      section: 'gift',
    },
    {
      key: GILDED_KEEPSAKE_ARTWORK_ASSETS.keepsakeInteriorTray,
      label: 'Keepsake Interior Photo',
      description: 'Inside tray revealed when keepsake box opens',
      defaultUrl: GILDED_KEEPSAKE_ARTWORK_ASSETS.keepsakeInteriorTray,
      section: 'gift',
    },
  ],
  [EMERALD_IRIS_TEMPLATE_ID]: [
    {
      key: EMERALD_IRIS_ARTWORK_ASSETS.coupleFlorentine,
      label: 'Couple Portrait',
      description: 'Hero editorial portrait in Countdown',
      defaultUrl: EMERALD_IRIS_ARTWORK_ASSETS.coupleFlorentine,
      section: 'countdown',
    },
    {
      key: EMERALD_IRIS_ARTWORK_ASSETS.storyConservatory,
      label: 'Story Conservatory Photo',
      description: 'Featured photo in Our Love Story',
      defaultUrl: EMERALD_IRIS_ARTWORK_ASSETS.storyConservatory,
      section: 'story',
    },
    {
      key: EMERALD_IRIS_ARTWORK_ASSETS.welcomeCloister,
      label: 'Welcome Cloister Photo',
      description: 'Evening reception visual in Welcome',
      defaultUrl: EMERALD_IRIS_ARTWORK_ASSETS.welcomeCloister,
      section: 'welcome',
    },
    {
      key: EMERALD_IRIS_ARTWORK_ASSETS.attireSalon,
      label: 'Attire Salon Photo',
      description: 'Dress code inspiration photo',
      defaultUrl: EMERALD_IRIS_ARTWORK_ASSETS.attireSalon,
      section: 'attire',
    },
    {
      key: EMERALD_IRIS_ARTWORK_ASSETS.florencePalazzo,
      label: 'Palazzo Stay Photo',
      description: 'Hotel & travel showcase image',
      defaultUrl: EMERALD_IRIS_ARTWORK_ASSETS.florencePalazzo,
      section: 'stay',
    },
    {
      key: EMERALD_IRIS_ARTWORK_ASSETS.irisVaultFrame,
      label: 'Gift Vault Artwork',
      description: 'Interactive keepsake frame in Gift section',
      defaultUrl: EMERALD_IRIS_ARTWORK_ASSETS.irisVaultFrame,
      section: 'gift',
    },
  ],
  [LILAC_LUMIERE_TEMPLATE_ID]: [
    {
      key: LILAC_LUMIERE_ARTWORK_ASSETS.coupleProvence,
      label: 'Couple Portrait',
      description: 'Featured Polaroid portrait in Countdown',
      defaultUrl: LILAC_LUMIERE_ARTWORK_ASSETS.coupleProvence,
      section: 'countdown',
    },
    {
      key: LILAC_LUMIERE_ARTWORK_ASSETS.storyGreenhouse,
      label: 'Love Story Snapshot',
      description: 'Editorial memory image in Story',
      defaultUrl: LILAC_LUMIERE_ARTWORK_ASSETS.storyGreenhouse,
      section: 'story',
    },
    {
      key: LILAC_LUMIERE_ARTWORK_ASSETS.welcomeWisteria,
      label: 'Welcome Tea Photo',
      description: 'Welcome celebration visual',
      defaultUrl: LILAC_LUMIERE_ARTWORK_ASSETS.welcomeWisteria,
      section: 'welcome',
    },
    {
      key: LILAC_LUMIERE_ARTWORK_ASSETS.attirePastel,
      label: 'Dress Code Photo',
      description: 'Garden pastel attire lookbook',
      defaultUrl: LILAC_LUMIERE_ARTWORK_ASSETS.attirePastel,
      section: 'attire',
    },
    {
      key: LILAC_LUMIERE_ARTWORK_ASSETS.provenceBastide,
      label: 'Bastide Stay Photo',
      description: 'Accommodation photo in Travel & Stay',
      defaultUrl: LILAC_LUMIERE_ARTWORK_ASSETS.provenceBastide,
      section: 'stay',
    },
    {
      key: LILAC_LUMIERE_ARTWORK_ASSETS.polaroidGiftCamera,
      label: 'Gift Camera Keepsake',
      description: 'Interactive camera gift artwork',
      defaultUrl: LILAC_LUMIERE_ARTWORK_ASSETS.polaroidGiftCamera,
      section: 'gift',
    },
  ],
  [DOVE_DISPATCH_TEMPLATE_ID]: [
    {
      key: DOVE_DISPATCH_ARTWORK_ASSETS.coupleTerrace,
      label: 'Couple Terrace Portrait',
      description: 'Primary portrait in Countdown section',
      defaultUrl: DOVE_DISPATCH_ARTWORK_ASSETS.coupleTerrace,
      section: 'countdown',
    },
    {
      key: DOVE_DISPATCH_ARTWORK_ASSETS.storyPergola,
      label: 'Love Story Photo',
      description: 'Coastal story image',
      defaultUrl: DOVE_DISPATCH_ARTWORK_ASSETS.storyPergola,
      section: 'story',
    },
    {
      key: DOVE_DISPATCH_ARTWORK_ASSETS.welcomeAperitivo,
      label: 'Welcome Aperitivo Photo',
      description: 'Cliffside reception image',
      defaultUrl: DOVE_DISPATCH_ARTWORK_ASSETS.welcomeAperitivo,
      section: 'welcome',
    },
    {
      key: DOVE_DISPATCH_ARTWORK_ASSETS.attireLinen,
      label: 'Dress Code Photo',
      description: 'Attire inspiration photograph',
      defaultUrl: DOVE_DISPATCH_ARTWORK_ASSETS.attireLinen,
      section: 'attire',
    },
    {
      key: DOVE_DISPATCH_ARTWORK_ASSETS.ravelloStay,
      label: 'Villa Stay Photo',
      description: 'Guest stay photograph',
      defaultUrl: DOVE_DISPATCH_ARTWORK_ASSETS.ravelloStay,
      section: 'stay',
    },
    {
      key: DOVE_DISPATCH_ARTWORK_ASSETS.waxSealGiftEnvelope,
      label: 'Gift Envelope Artwork',
      description: 'Interactive gift keepsake visual',
      defaultUrl: DOVE_DISPATCH_ARTWORK_ASSETS.waxSealGiftEnvelope,
      section: 'gift',
    },
  ],
  [VELVET_SOLITAIRE_TEMPLATE_ID]: [
    {
      key: VELVET_SOLITAIRE_ARTWORK_ASSETS.coupleRiviera,
      label: 'Couple Riviera Portrait',
      description: 'Primary portrait in Countdown',
      defaultUrl: VELVET_SOLITAIRE_ARTWORK_ASSETS.coupleRiviera,
      section: 'countdown',
    },
    {
      key: VELVET_SOLITAIRE_ARTWORK_ASSETS.storyPlaceVendome,
      label: 'Story Editorial Photo',
      description: 'Feature photograph in Love Story',
      defaultUrl: VELVET_SOLITAIRE_ARTWORK_ASSETS.storyPlaceVendome,
      section: 'story',
    },
    {
      key: VELVET_SOLITAIRE_ARTWORK_ASSETS.welcomeFountain,
      label: 'Welcome Soirée Photo',
      description: 'Welcome event showcase image',
      defaultUrl: VELVET_SOLITAIRE_ARTWORK_ASSETS.welcomeFountain,
      section: 'welcome',
    },
    {
      key: VELVET_SOLITAIRE_ARTWORK_ASSETS.attireCouture,
      label: 'Couture Dress Code Photo',
      description: 'Style lookbook in Attire section',
      defaultUrl: VELVET_SOLITAIRE_ARTWORK_ASSETS.attireCouture,
      section: 'attire',
    },
    {
      key: VELVET_SOLITAIRE_ARTWORK_ASSETS.rivieraPalaceStay,
      label: 'Palace Stay Photo',
      description: 'Travel & Stay feature image',
      defaultUrl: VELVET_SOLITAIRE_ARTWORK_ASSETS.rivieraPalaceStay,
      section: 'stay',
    },
    {
      key: VELVET_SOLITAIRE_ARTWORK_ASSETS.velvetRingBoxGift,
      label: 'Ring Box Gift Visual',
      description: 'Interactive keepsake box visual',
      defaultUrl: VELVET_SOLITAIRE_ARTWORK_ASSETS.velvetRingBoxGift,
      section: 'gift',
    },
  ],
  [AQUA_BLOOM_TEMPLATE_ID]: [
    {
      key: AQUA_BLOOM_ARTWORK_ASSETS.couplePavilion,
      label: 'Couple Pavilion Portrait',
      description: 'Primary portrait in Countdown',
      defaultUrl: AQUA_BLOOM_ARTWORK_ASSETS.couplePavilion,
      section: 'countdown',
    },
    {
      key: AQUA_BLOOM_ARTWORK_ASSETS.storyWaterGarden,
      label: 'Water Garden Story Photo',
      description: 'Love Story feature image',
      defaultUrl: AQUA_BLOOM_ARTWORK_ASSETS.storyWaterGarden,
      section: 'story',
    },
    {
      key: AQUA_BLOOM_ARTWORK_ASSETS.welcomeLanternLagoon,
      label: 'Welcome Lagoon Photo',
      description: 'Welcome dinner showcase image',
      defaultUrl: AQUA_BLOOM_ARTWORK_ASSETS.welcomeLanternLagoon,
      section: 'welcome',
    },
    {
      key: AQUA_BLOOM_ARTWORK_ASSETS.attireFluidSilk,
      label: 'Attire Lookbook Photo',
      description: 'Dress code inspiration image',
      defaultUrl: AQUA_BLOOM_ARTWORK_ASSETS.attireFluidSilk,
      section: 'attire',
    },
    {
      key: AQUA_BLOOM_ARTWORK_ASSETS.baliSanctuaryStay,
      label: 'Sanctuary Stay Photo',
      description: 'Travel & Stay feature photo',
      defaultUrl: AQUA_BLOOM_ARTWORK_ASSETS.baliSanctuaryStay,
      section: 'stay',
    },
    {
      key: AQUA_BLOOM_ARTWORK_ASSETS.crystalLotusBowl,
      label: 'Gift Keepsake Image',
      description: 'Gift section focal visual',
      defaultUrl: AQUA_BLOOM_ARTWORK_ASSETS.crystalLotusBowl,
      section: 'gift',
    },
  ],
  [CHATEAU_GATES_TEMPLATE_ID]: [
    {
      key: CHATEAU_GATES_ARTWORK_ASSETS.coupleFountain,
      label: 'Couple Estate Portrait',
      description: 'Main portrait in Countdown & Story',
      defaultUrl: CHATEAU_GATES_ARTWORK_ASSETS.coupleFountain,
      section: 'countdown',
    },
    {
      key: CHATEAU_GATES_ARTWORK_ASSETS.gardenBanquet,
      label: 'Garden Banquet Photo',
      description: 'Reception & Welcome venue photo',
      defaultUrl: CHATEAU_GATES_ARTWORK_ASSETS.gardenBanquet,
      section: 'welcome',
    },
  ],
  [HARMONIA_SONATA_TEMPLATE_ID]: [
    {
      key: HARMONIA_SONATA_ARTWORK_ASSETS.couplePalazzo,
      label: 'Couple Palazzo Portrait',
      description: 'Primary portrait in Countdown',
      defaultUrl: HARMONIA_SONATA_ARTWORK_ASSETS.couplePalazzo,
      section: 'countdown',
    },
    {
      key: HARMONIA_SONATA_ARTWORK_ASSETS.florenceCourtyard,
      label: 'Courtyard Venue Photo',
      description: 'Welcome & venue showcase image',
      defaultUrl: HARMONIA_SONATA_ARTWORK_ASSETS.florenceCourtyard,
      section: 'welcome',
    },
  ],
  [AZURE_HORIZON_TEMPLATE_ID]: [
    {
      key: AZURE_HORIZON_ARTWORK_ASSETS.coupleTerrace,
      label: 'Couple Coastal Portrait',
      description: 'Primary portrait in Countdown',
      defaultUrl: AZURE_HORIZON_ARTWORK_ASSETS.coupleTerrace,
      section: 'countdown',
    },
    {
      key: AZURE_HORIZON_ARTWORK_ASSETS.ravelloBelvedere,
      label: 'Belvedere Venue Photo',
      description: 'Welcome & venue image',
      defaultUrl: AZURE_HORIZON_ARTWORK_ASSETS.ravelloBelvedere,
      section: 'welcome',
    },
  ],
  [ARCANA_OF_TWO_TEMPLATE_ID]: [
    {
      key: ARCANA_OF_TWO_ARTWORK_ASSETS.coupleTarot,
      label: 'Couple Celestial Portrait',
      description: 'Primary portrait in Countdown',
      defaultUrl: ARCANA_OF_TWO_ARTWORK_ASSETS.coupleTarot,
      section: 'countdown',
    },
    {
      key: ARCANA_OF_TWO_ARTWORK_ASSETS.candlelitBanquet,
      label: 'Candlelit Banquet Photo',
      description: 'Welcome & reception atmosphere photo',
      defaultUrl: ARCANA_OF_TWO_ARTWORK_ASSETS.candlelitBanquet,
      section: 'welcome',
    },
  ],
  [LUMIERE_CINEMA_TEMPLATE_ID]: [
    {
      key: LUMIERE_CINEMA_ARTWORK_ASSETS.coupleCinema,
      label: 'Couple Premiere Portrait',
      description: 'Featured film still in Countdown',
      defaultUrl: LUMIERE_CINEMA_ARTWORK_ASSETS.coupleCinema,
      section: 'countdown',
    },
    {
      key: LUMIERE_CINEMA_ARTWORK_ASSETS.premiereCourtyard,
      label: 'Premiere Courtyard Photo',
      description: 'Welcome & venue film still',
      defaultUrl: LUMIERE_CINEMA_ARTWORK_ASSETS.premiereCourtyard,
      section: 'welcome',
    },
  ],
  [LANTERN_LOTUS_TEMPLATE_ID]: [
    {
      key: LANTERN_LOTUS_ARTWORK_ASSETS.lanternSky,
      label: 'Lantern Sky Artwork',
      description: 'Featured sky-lantern portrait in Countdown & Story',
      defaultUrl: LANTERN_LOTUS_ARTWORK_ASSETS.lanternSky,
      section: 'countdown',
    },
    {
      key: LANTERN_LOTUS_ARTWORK_ASSETS.lakePavilion,
      label: 'Lake Pavilion Photo',
      description: 'Welcome & waterfront venue artwork',
      defaultUrl: LANTERN_LOTUS_ARTWORK_ASSETS.lakePavilion,
      section: 'welcome',
    },
  ],
  [SAHARA_SOLSTICE_TEMPLATE_ID]: [
    {
      key: SAHARA_SOLSTICE_ARTWORK_ASSETS.macrameArch,
      label: 'Macramé Arch Portrait',
      description: 'Primary desert arch artwork in Countdown',
      defaultUrl: SAHARA_SOLSTICE_ARTWORK_ASSETS.macrameArch,
      section: 'countdown',
    },
    {
      key: SAHARA_SOLSTICE_ARTWORK_ASSETS.goldenDunes,
      label: 'Golden Dunes Photo',
      description: 'Welcome & desert oasis celebration photo',
      defaultUrl: SAHARA_SOLSTICE_ARTWORK_ASSETS.goldenDunes,
      section: 'welcome',
    },
  ],
  [RIAD_ZELLIGE_TEMPLATE_ID]: [
    {
      key: RIAD_ZELLIGE_ARTWORK_ASSETS.mosaicStar,
      label: 'Mosaic Star Artwork',
      description: 'Primary Moroccan mosaic artwork in Countdown',
      defaultUrl: RIAD_ZELLIGE_ARTWORK_ASSETS.mosaicStar,
      section: 'countdown',
    },
    {
      key: RIAD_ZELLIGE_ARTWORK_ASSETS.riadCourtyard,
      label: 'Riad Courtyard Photo',
      description: 'Welcome & courtyard feast showcase photo',
      defaultUrl: RIAD_ZELLIGE_ARTWORK_ASSETS.riadCourtyard,
      section: 'welcome',
    },
  ],
  [GRAND_OVERTURE_TEMPLATE_ID]: [
    {
      key: GRAND_OVERTURE_ARTWORK_ASSETS.orchestraStage,
      label: 'Orchestra Stage Artwork',
      description: 'Primary opera stage artwork in Countdown',
      defaultUrl: GRAND_OVERTURE_ARTWORK_ASSETS.orchestraStage,
      section: 'countdown',
    },
    {
      key: GRAND_OVERTURE_ARTWORK_ASSETS.operaHall,
      label: 'Grand Opera Hall Photo',
      description: 'Welcome & royal ballroom venue photo',
      defaultUrl: GRAND_OVERTURE_ARTWORK_ASSETS.operaHall,
      section: 'welcome',
    },
  ],
};

/**
 * Returns every editable image slot for ANY template in the app:
 * 1. Cover Background / Frame Image (fits seamlessly into the cover canvas)
 * 2. Every built-in editorial photo in Wedding templates
 * 3. Custom Feature Photo & Venue Photo slots for Birthday & Anniversary templates
 */
export function getEditableImageSlotsForTemplate(
  template: InvitationTemplateDefinition,
): EditableImageSlot[] {
  const coverSlot: EditableImageSlot = {
    key: 'cover',
    label: 'Cover Background Artwork',
    description:
      'Main invitation cover frame — automatically fitted cleanly into the 9:16 stage',
    defaultUrl: template.finalBloomFrameUrl,
    section: 'cover',
    isCover: true,
  };

  const builtinSlots = WEDDING_ARTWORK_SLOTS[template.id];
  if (builtinSlots && builtinSlots.length > 0) {
    return [coverSlot, ...builtinSlots];
  }

  // Birthday, Anniversary & Graduation templates support custom Feature Photo & Venue Photo frames
  return [
    coverSlot,
    {
      key: 'story-feature-photo',
      label:
        template.category === 'birthday'
          ? 'Birthday Honoree / Party Photo'
          : template.category === 'graduation'
            ? 'Graduate Portrait / Milestone Photo'
            : 'Couple Anniversary Photo',
      description:
        template.category === 'graduation'
          ? 'Displays a fitted graduate portrait or campus photo inside the Academic Milestones section'
          : 'Displays a fitted custom photo banner inside the Story / Highlights section',
      defaultUrl: '',
      section: 'story',
      isOptionalSlot: true,
    },
    {
      key: 'venue-feature-photo',
      label:
        template.category === 'graduation'
          ? 'Campus / Ceremony Hall Photo'
          : 'Venue / Celebration Photo',
      description:
        template.category === 'graduation'
          ? 'Displays a fitted campus or reception hall photo inside the Campus & Stay section'
          : 'Displays a fitted custom photo card inside the Venue & Stay section',
      defaultUrl: '',
      section: 'stay',
      isOptionalSlot: true,
    },
  ];
}
