import type { SupportedLanguage } from '../../../types/invitation';

export interface InvitationCopyDictionary {
  code: SupportedLanguage;
  label: string;
  rsvpButton: string;
  viewLocation: string;
  viewOnMap: string;
  togetherWithFamilies: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  countdownCelebrationArrived: string;
  theDetailsTitle: string;
  theDetailsSubtitle: string;
  weddingDayLabel: string;
  theCelebrationsTitle: string;
  celebrationKicker: string;
  programmeSubtitle: string;
  dressCodeTitle: string;
  dressCodeKicker: string;
  tapSwatchHint: string;
  whereToStayTitle: string;
  whereToStayKicker: string;
  bookingCodeLabel: string;
  copiedLabel: string;
  weddingGiftTitle: string;
  tapToUnfoldGift: string;
  tapToFoldGift: string;
  copyDetails: string;
  rsvpSectionTitle: string;
  rsvpQuestion: string;
  acceptLabel: string;
  declineLabel: string;
  whichEventsLabel: string;
  guestNameLabel: string;
  guestCountLabel: string;
  messageLabel: string;
  confirmResponse: string;
  thankYouTitle: string;
  loveStoryTitle: string;
  loveStoryKicker: string;
  tapCardHint: string;
  songRequestLabel: string;
  songRequestPlaceholder: string;
  finaleKicker: string;
  finaleCaption: string;
  replayBloomLabel: string;
}

export const ENGLISH_INVITATION_COPY: InvitationCopyDictionary = {
  code: 'en',
  label: 'EN',
  rsvpButton: 'RSVP',
  viewLocation: 'View Location',
  viewOnMap: 'View on Map',
  togetherWithFamilies: 'Together with their Families',
  days: 'Days',
  hours: 'Hours',
  minutes: 'Minutes',
  seconds: 'Seconds',
  countdownCelebrationArrived: 'The celebration has begun',
  theDetailsTitle: 'The Details',
  theDetailsSubtitle: 'A weekend of celebration by the lake',
  weddingDayLabel: 'Wedding Day',
  theCelebrationsTitle: 'The Celebrations',
  celebrationKicker: 'A Celebration of Love',
  programmeSubtitle: 'The day, hour by hour',
  dressCodeTitle: 'Dress Code',
  dressCodeKicker: 'Attire & Palette Inspiration',
  tapSwatchHint: 'Tap a silk petal swatch to explore the palette',
  whereToStayTitle: 'Where to Stay',
  whereToStayKicker: 'Recommended Hotels Near the Venue',
  bookingCodeLabel: 'Guest Block Code',
  copiedLabel: 'Copied',
  weddingGiftTitle: 'Wedding Gift',
  tapToUnfoldGift: 'Tap the origami seal to unfold our note',
  tapToFoldGift: 'Fold note',
  copyDetails: 'Copy Registry Details',
  rsvpSectionTitle: 'Kindly Respond',
  rsvpQuestion: 'Will you be joining our celebration?',
  acceptLabel: 'Joyfully Accepts',
  declineLabel: 'Regretfully Declines',
  whichEventsLabel: 'Which moments will you attend?',
  guestNameLabel: 'Full Name',
  guestCountLabel: 'Number of Guests',
  messageLabel: 'Dietary Notes or Wishes (Optional)',
  confirmResponse: 'Confirm Response',
  thankYouTitle: 'With All Our Gratitude',
  loveStoryTitle: 'Our Story',
  loveStoryKicker: 'Chapters Along the Way',
  tapCardHint: 'Tap a keepsake card to turn the page in 3D',
  songRequestLabel: 'Song Request for the Dancefloor (Optional)',
  songRequestPlaceholder: 'A song that brings you to the dancefloor...',
  finaleKicker: 'With Love & Gratitude',
  finaleCaption: 'We cannot wait to celebrate this unforgettable weekend with you.',
  replayBloomLabel: 'Replay Origami Opening',
};

export const INVITATION_TRANSLATIONS: Record<
  SupportedLanguage,
  InvitationCopyDictionary
> = {
  en: ENGLISH_INVITATION_COPY,
  it: ENGLISH_INVITATION_COPY,
  fr: ENGLISH_INVITATION_COPY,
  es: ENGLISH_INVITATION_COPY,
};

export const SUPPORTED_LANGUAGES: readonly SupportedLanguage[] = ['en'];
