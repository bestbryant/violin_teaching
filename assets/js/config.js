/* ==========================================================================
   SITE CONFIG — this is the file to edit.
   Everything here is written into all three pages automatically when they load.
   Change a price or an email once, and it updates across the whole site.
   You do not need to know JavaScript to edit this. Just change the text
   between the quote marks, and keep the quote marks and commas where they are.
   ========================================================================== */

const SITE = {
  /* ---- Basics -------------------------------------------------------- */

  name: "Virtuistic Violin Teachers",

  // Short line that appears under the logo in the footer.
  tagline: "Patient, personal violin instruction for young beginners.",

  // The address parents will email. Shows up in the footer and on the
  // About and Schedule pages. [FILL THIS IN]
  email: "hello@example.com",

  // The town or region "local / in-person" covers. [FILL THIS IN]
  serviceArea: "[YOUR TOWN OR REGION]",

  /* ---- Booking ------------------------------------------------------- */

  // Paste your Google Calendar appointment schedule booking link here.
  //
  //   Google Calendar -> Create -> Appointment schedule -> Share
  //   -> copy the booking page link. It looks like:
  //   https://calendar.google.com/calendar/appointments/schedules/AcZssZ...
  //
  // While this is left empty (""), the Schedule page politely shows an
  // "email us to book" card instead of an empty box. Nothing looks broken.
  bookingUrl: "",

  /* ---- Rates --------------------------------------------------------- */
  // Shown as cards on the Schedule page. Edit the prices and the bullet
  // points freely. To add a fourth card, copy one whole { ... } block and
  // paste it after the last one, keeping the comma between blocks.

  rates: [
    {
      name: "Single Lesson",
      price: "$25",
      unit: "per 30 minutes",
      note: "A good way to start",
      features: [
        "One-on-one instruction",
        "In person or remote",
        "Written practice notes after every lesson",
      ],
      featured: false,
    },
    {
      name: "Standard Lesson",
      price: "$35",
      unit: "per 45 minutes",
      note: "What most students choose",
      features: [
        "One-on-one instruction",
        "In person or remote",
        "Written practice notes after every lesson",
        "Time for both technique and repertoire",
        "Sheet music provided",
      ],
      featured: true,
    },
    {
      name: "Four-Lesson Package",
      price: "$125",
      unit: "for four 45-minute lessons",
      note: "Save $15",
      features: [
        "Everything in a standard lesson",
        "Same weekly time slot held for you",
        "A four-week progress plan",
        "Free reschedule on any lesson",
      ],
      featured: false,
    },
  ],
};

/* Make the config available to main.js. Nothing below needs editing. */
window.SITE = SITE;
