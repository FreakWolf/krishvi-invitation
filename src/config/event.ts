/**
 * Single source of truth for the invitation.
 * Edit the values below; nothing else needs to change.
 */
export const event = {
  babyName: "KRISHVI",
  title: "शुभ नामकरण संस्कार",
  tagline: "हमारे जीवन में आई एक नन्ही सी खुशी...",
  blessing: "॥ श्री गणेशाय नमः ॥",

  /** Set your deployed URL (used for sharing / social preview). Falls back to Vercel's URL. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://krishvi-invitation.vercel.app/",

  date: {
    /** Calendar date, ISO (year-month-day). */
    iso: "2026-12-07",
    display: "सोमवार, 7 दिसंबर 2026",
    /** Time zone offset used for the calendar file. */
    utcOffset: "+05:30",
  },

  /** Placeholders: replace with real names. Leave "" to show the bracketed placeholder text. */
  family: {
    // parents: "",
    // parentsPlaceholder: "[माता-पिता के नाम]",
    // familyName: "",
    // familyPlaceholder: "[समस्त परिवार]",
  },

  /** Hindi invitation text. Use {name} for the baby's name. */
  invitation: {
    heading: "सप्रेम निमंत्रण",
    paragraphs: [
      "ईश्वर की असीम कृपा एवं बड़ों के आशीर्वाद से हमारे परिवार में एक नन्ही सी खुशी का आगमन हुआ है।",
      "हमारी {name} के शुभ नामकरण संस्कार के पावन अवसर पर आयोजित मंगलमय कार्यक्रम में आपकी गरिमामयी उपस्थिति सादर प्रार्थनीय है।",
      "आप सपरिवार पधारकर {name} को अपना स्नेह एवं आशीर्वाद प्रदान करें।",
    ],
    // invitedBy: "सादर आमंत्रित:",
  },

  /** `start` / `end` are 24h "HH:MM" and drive the calendar entry. `end` is optional. */
  schedule: [
    { icon: "puja", label: "09:00 AM – 11:00 AM", title: "शुभ नामकरण एवं पूजा", start: "09:00", end: "11:00" },
    { icon: "kirtan", label: "12:00 PM – 01:00 PM", title: "भजन एवं कीर्तन", start: "12:00", end: "13:00" },
    { icon: "bhoj", label: "01:20 PM onwards", title: "स्नेह भोज", start: "13:20", end: "15:00" },
  ] as const,

  venue: {
    heading: "कार्यक्रम स्थल",
    /** No venue name was provided; add one here if wanted, e.g. "xyz Hall". */
    name: "",
    lines: [
      "103, 1st FLOOR, Radiont Manor, 1st Main Rd,",
      "Muthappa Block, Ganga Nagar Extension,",
      "RT Nagar, Bengaluru,",
      "Karnataka 560032",
    ],
    mapsUrl: "https://maps.app.goo.gl/xB7Thiwx4tVGVSfw8",
    mapsButton: "Google Maps पर दिशा देखें",
  },

  closing: {
    line1: "आपकी उपस्थिति हमारे लिए सौभाग्य की बात होगी।",
    line2: "{name} को अपना स्नेह एवं आशीर्वाद प्रदान करें।",
    end: "॥ शुभम भवतु ॥",
  },

  share: {
    /** WhatsApp message. {url} is replaced by the page link. */
    message: "॥ श्री गणेशाय नमः ॥\n\nसप्रेम निमंत्रण\n\nहमारे परिवार में आयोजित {name} के शुभ नामकरण संस्कार में आप सपरिवार सादर आमंत्रित हैं।\n\nदिनांक: सोमवार, 7 दिसंबर 2026\n\nसमय: प्रातः 09:00 बजे से\n\nस्थान: {address}\n\nआपकी उपस्थिति एवं आशीर्वाद की प्रतीक्षा रहेगी।\n\n{url}",
    /** Optional: RSVP phone number with country code, digits only (e.g. "919876543210"). Empty = share-picker. */
    rsvpPhone: "",
    rsvpMessage: "नमस्ते 🙏 हम {name} के शुभ नामकरण संस्कार ({date}) में अवश्य उपस्थित होंगे।",
  },

  seo: {
    title: "KRISHVI | शुभ नामकरण संस्कार",
    description: "KRISHVI के शुभ नामकरण संस्कार में आपको सादर आमंत्रित करते हैं। सोमवार, 7 दिसंबर 2026, RT Nagar, बेंगलुरु।",
  },

  audio: {
    music: "/audio/krishvi-flute.mp3",
    bell: "/audio/temple-bell.mp3",
    /** 0 to 1 */
    volume: 0.18,
  },
};

export const fill = (text: string, vars: Record<string, string> = {}) =>
  text.replace(/\{(\w+)\}/g, (_, k) => (k === "name" ? event.babyName : vars[k] ?? `{${k}}`));
