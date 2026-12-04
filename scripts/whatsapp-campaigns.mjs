// WhatsApp campaigns sent by scripts/whatsapp-messages.mjs.
//
// Each campaign is tracked in its own Sheets tab (created on first
// `prepare`) and maps a guest's rsvp_status to an approved Meta template.
// This map is the single source of truth for who gets a message: any status
// not listed here (including a blank one) is excluded as
// `campaign not configured`. Templates take exactly one body variable,
// {{1}} = greeting_name — unless the campaign sets `greeting: false`, in
// which case its templates must have no variables at all.

export const CAMPAIGNS = {
  reminder_1_month: {
    tab: 'WA_reminder_1_month',
    language: 'en',
    templates: {
      attending_both: 'wedding_reminder_both_v2',
      attending_5th: 'wedding_reminder_reception',
    },
  },
  // Sent on 3rd December, the day before the Indian wedding (Friday 4th).
  indian_reminder: {
    tab: 'WA_indian_reminder',
    language: 'en',
    templates: {
      attending_both: 'indian_v2_reminder',
      attending_4th: 'indian_v2_reminder',
    },
  },
  // Sent on 4th December, the day before the reception (Saturday 5th).
  reception_reminder: {
    tab: 'WA_reception_reminder',
    language: 'en',
    templates: {
      attending_both: 'reception_reminder',
      attending_5th: 'reception_reminder',
    },
  },
  // Sent on 4th December after reception_reminder. Template has no variables.
  reception_traffic: {
    tab: 'WA_reception_traffic',
    language: 'en',
    greeting: false,
    templates: {
      attending_both: 'reception_traffic',
      attending_5th: 'reception_traffic',
    },
  },
};
