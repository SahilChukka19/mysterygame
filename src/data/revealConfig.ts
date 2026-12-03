/**
 * Final Reveal & Birthday Invitation Configuration.
 *
 * IMPORTANT:
 * - Only imported inside `FinalRevealScreen` so no reveal details leak earlier.
 * - Keep event specifics editable here without touching application logic.
 */

export interface EditableItineraryItem {
  id: string;
  dateLabel: string;
  title: string;
  details: string;
}

export interface EditablePackingItem {
  id: string;
  label: string;
}

export const REVEAL_CONFIG = {
  // Hardcoded birthday honoree displayed in the final reveal & invitation
  recipientName: 'Nanu',
  // Sender identity revealed at the end of the final transmission
  senderName: '[ORGANISER / SENDER NAME TO BE PROVIDED]',
  senderRoleNote: 'The Unknown — Architect of The Last Transmission',

  // Core fixed event details
  celebrationDate: '27 December 2026',
  getawayDates: '26–27 December 2026',
  countdownTargetIso: '2026-12-26T00:00:00',
  destination: 'Karjat, Maharashtra',

  // Editable venue, address & travel placeholders (do not invent specifics)
  villa: {
    name: '[VILLA NAME / DETAILS TO BE PROVIDED]',
    address: '[VILLA ADDRESS / MAP PIN TO BE PROVIDED]',
    bookingDetails: '[CHECK-IN / BOOKING REFERENCE TO BE PROVIDED]',
    travelArrangements: '[TRAVEL & CARPOOL DETAILS TO BE PROVIDED]',
  },

  // Final voice recording subtitle beats (aligned with prerecorded audio)
  finalVoiceTranscript: [
    { atMs: 400, speaker: 'THE UNKNOWN', line: 'You actually made it, {{NAME}}.' },
    { atMs: 2200, speaker: 'THE UNKNOWN', line: 'Every clue. Every message. Every location.' },
    {
      atMs: 4200,
      speaker: 'THE UNKNOWN',
      line: "You thought you were investigating someone else's mystery.",
    },
    { atMs: 6500, speaker: 'THE UNKNOWN', line: '...' },
    {
      atMs: 7400,
      speaker: 'THE UNKNOWN',
      line: 'But this entire investigation was created for one person.',
    },
    { atMs: 9600, speaker: 'THE UNKNOWN', line: 'YOU.' },
  ],

  getPersonalMessage: (playerName: string) => [
    `Well, detective (${playerName}). You followed every clue, solved every puzzle and made it all the way here.`,
    `But this time, there's nothing to investigate.`,
    `Just pack your bags, keep the dates free and get ready for a little adventure.`,
    `Your next mission is to show up.`,
    `Happy Birthday!`,
  ],

  itinerary: [
    {
      id: 'day1-arrival',
      dateLabel: '26 December 2026',
      title: 'Departure and check-in',
      details: '[DEPARTURE TIME, MEETING POINT & VILLA CHECK-IN DETAILS TO BE PROVIDED]',
    },
    {
      id: 'day2-celebration',
      dateLabel: '27 December 2026',
      title: 'Birthday celebration and activities',
      details: '[BIRTHDAY CELEBRATION SCHEDULE & VILLA ACTIVITIES TO BE PROVIDED]',
    },
    {
      id: 'day2-return',
      dateLabel: '27 December 2026',
      title: 'Return journey',
      details: '[CHECK-OUT TIME & RETURN TRAVEL DETAILS TO BE PROVIDED]',
    },
  ] satisfies EditableItineraryItem[],

  packingChecklist: [
    { id: 'pack-clothes', label: 'Clothes' },
    { id: 'pack-footwear', label: 'Comfortable footwear' },
    { id: 'pack-toiletries', label: 'Toiletries' },
    { id: 'pack-essentials', label: 'Personal essentials' },
    { id: 'pack-extra', label: '[OPTIONAL EXTRA ITEMS TO BE ADDED BY ORGANISER]' },
  ] satisfies EditablePackingItem[],
};
