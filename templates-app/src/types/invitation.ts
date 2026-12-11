export type OpeningPhase = 'opening' | 'transitioning' | 'invitation';

export type SupportedLanguage = 'en' | 'it' | 'fr' | 'es';

export type EditSectionId =
  | 'cover'
  | 'countdown'
  | 'story'
  | 'welcome'
  | 'timeline'
  | 'attire'
  | 'stay'
  | 'gift'
  | 'rsvp';

export interface TimelineEventItem {
  id: string;
  time: string;
  title: string;
  subtitle: string;
}

export interface HotelRecommendation {
  id: string;
  name: string;
  distance: string;
  note: string;
  mapsUrl: string;
}

export interface LoveStoryMilestone {
  id: string;
  chapter: string;
  year: string;
  title: string;
  location: string;
  story: string;
}

export interface RsvpCustomField {
  id: string;
  label: string;
  type: 'choice' | 'text';
  scope: 'guest' | 'party';
  options: string[];
  placeholder?: string;
}

export interface RsvpFormConfig {
  collectGuestNames: boolean;
  foodEnabled: boolean;
  foodLabel: string;
  foodOptions: string[];
  drinkEnabled: boolean;
  drinkLabel: string;
  drinkOptions: string[];
  dietaryEnabled: boolean;
  dietaryLabel: string;
  dietaryOptions: string[];
  songRequestEnabled: boolean;
  songRequestLabel: string;
  messageEnabled: boolean;
  messageLabel: string;
  customFields: RsvpCustomField[];
}

export interface RsvpGuestDetail {
  name: string;
  food?: string;
  drink?: string;
  dietary?: string[];
  dietaryNote?: string;
  customAnswers?: Record<string, string>;
}

export type ImageFitMode = 'cover' | 'contain';

export type ImageFocalPosition =
  | 'center'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right';

export interface CustomImageOverride {
  mediaRef: string;
  fileName: string;
  fileSize: number;
  fit: ImageFitMode;
  position: ImageFocalPosition;
}

export interface CustomAudioMeta {
  mediaRef: string;
  fileName: string;
  fileSize: number;
}

export interface TemplatePalette {
  primaryBlush: string;
  dustyRose: string;
  peach: string;
  champagneGold: string;
  lightGold: string;
  ivory: string;
  warmCocoa: string;
  deepRose: string;
}

export interface InvitationContent {
  language: SupportedLanguage;
  monogram: string;
  introStanzaOne: string;
  introStanzaTwo: string;
  partnerOne: string;
  partnerTwo: string;
  weddingDate: string;
  weddingIsoDate: string;
  weddingTime: string;
  venueName: string;
  venueLocation: string;
  mapsUrl: string;
  additionalMessage: string;
  celebrationDetails: string;
  rsvpDeadline: string;
  rsvpEnabled: boolean;
  maxGuestsPerRsvp: number;
  rsvpConfig?: RsvpFormConfig;
  musicEnabled: boolean;
  musicTitle: string;
  musicUrl: string;
  customAudioMeta?: CustomAudioMeta;
  customCoverImage?: CustomImageOverride;
  customImages?: Record<string, CustomImageOverride>;
  /* Multi-chapter editorial suite content */
  familiesLineOne: string;
  familiesLineTwo: string;
  loveStory: LoveStoryMilestone[];
  welcomeEventTitle: string;
  welcomeEventVenue: string;
  welcomeEventDate: string;
  welcomeEventNote: string;
  timeline: TimelineEventItem[];
  dressCodeTitle: string;
  dressCodeSubtitle: string;
  stayIntro: string;
  stayConciergeEmail: string;
  stayBookingCode: string;
  hotels: HotelRecommendation[];
  giftHeadline: string;
  giftNote: string;
  giftRegistryLabel: string;
  giftRegistryDetails: string;
}

export interface RsvpSubmission {
  id: string;
  templateId: string;
  guestName: string;
  attending: 'yes' | 'no';
  guestCount: number;
  guests?: RsvpGuestDetail[];
  partyCustomAnswers?: Record<string, string>;
  eventsAttending?: string[];
  songRequest?: string;
  message: string;
  submittedAt: string;
}

export type InvitationCategory =
  | 'wedding'
  | 'birthday'
  | 'anniversary'
  | 'graduation';

export interface InvitationTemplateDefinition {
  id: string;
  category?: InvitationCategory;
  name: string;
  subtitle: string;
  description: string;
  collection: string;
  aspectRatio: '9:16';
  palette: TemplatePalette;
  openingVideoUrl: string;
  openingPosterUrl: string;
  finalBloomFrameUrl: string;
  defaultContent: InvitationContent;
}
