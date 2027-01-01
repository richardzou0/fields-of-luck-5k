// Every word and link on the site lives here, copied from content.json (Design A v2).
// When Sanity is connected, getContent() in lib/content.ts reads from Sanity instead,
// and this file becomes the starting content that gets moved in.

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  // From the hotspot set in Sanity, as a CSS object-position like "50% 30%"
  position?: string;
};

// The same photo cropped twice: phone (portrait-ish) and desktop (landscape-ish).
export type ArtPhoto = {
  phone: Photo;
  desktop: Photo;
};

export type Link = { label: string; url: string };


export const site = {
  site: {
    url: "https://www.fieldsofluckrun.com",
    tabTitle: "Fields of Luck 5K | March 14, 2027 | The Flower Fields, Carlsbad",
    partnersTabTitle: "Partners | Fields of Luck 5K",
    description:
      "A limited-entry 5K through The Flower Fields at Carlsbad Ranch on Sunday, March 14, 2027. T-shirt, medal and Flower Fields admission included.",
    shareImage: { src: "/images/share-image.jpg", width: 1200, height: 630, alt: "Fields of Luck 5K" },
    logo: { src: "/images/logos/fields-of-luck-2027.png", width: 600, height: 587, alt: "Fields of Luck 5K" },
    photoCredit: "Photos: Toby Ogden & The Flower Fields",
    copyright: "© 2027",
  },

  race: {
    name: "Fields of Luck 5K",
    dateLong: "Sunday, March 14, 2027",
    startISO: "2027-03-14T07:30:00-07:00",
    startTime: "7:30 AM",
    venueName: "The Flower Fields",
    venueShort: "The Flower Fields, Carlsbad",
    venueAddress: "The Flower Fields, 5704 Paseo del Norte, Carlsbad, CA 92008",
    venueDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=The+Flower+Fields%2C+5704+Paseo+del+Norte%2C+Carlsbad%2C+CA+92008",
    registerUrl: "https://raceroster.com/events/2027/168982/fields-of-luck-5k",
    registerLabel: "Register now",
  },

  menu: [
    { label: "Race Weekend", to: "/#weekend" },
    { label: "Course", to: "/#course" },
    { label: "What You Get", to: "/#get" },
    { label: "Giving Back", to: "/#giving" },
    { label: "FAQ", to: "/#faq" },
    { label: "Partners", to: "/partners" },
    { label: "2026 Recap", to: "/#recap" },
  ],

  hero: {
    headline: "Fields of Luck 5K",
    tagline: "Where green meets bloom.",
    phone: {
      src: "/images/photos/hero-phone.jpg",
      width: 1170,
      height: 1932,
      alt: "Runners on the path beside rows of orange ranunculus",
    } as Photo,
    videoPoster: {
      src: "/images/photos/hero-video-poster.jpg",
      width: 1600,
      height: 900,
      alt: "Rows of orange ranunculus under a wide sky, with runners on the path",
    } as Photo,
    video: "/video/hero-drone-loop.mp4",
  },

  why: {
    headline: "Kick off St. Patrick’s week in full color.",
    lead: "The Fields of Luck 5K is a limited-entry run, walk or stroll through The Flower Fields at Carlsbad Ranch, one of San Diego’s most iconic spring destinations.",
    body: [
      "You’ll run two loops past rows of blooming ranunculus, with the Pacific in view, before the gates open to the public. Few people ever get to see the fields this way.",
      "Wear green, gold or full St. Paddy’s gear. Chase a PR, stop for photos, or walk it with friends. Then stay as long as you like, because your entry includes admission to The Flower Fields for the day.",
      "**Family and group discounts available.** [Email us](#contact) to ask.",
    ],
    closing: "Spots are limited. When they’re gone, they’re gone.",
  },

  weekend: {
    headline: "Race Weekend",
    photo: {
      phone: { src: "/images/photos/start-line-phone.jpg", width: 1170, height: 975, alt: "Runners at the start line under the arch" },
      desktop: { src: "/images/photos/start-line-desktop.jpg", width: 2200, height: 1240, alt: "Runners at the start line under the arch" },
    } satisfies ArtPhoto,
    pickup: {
      headline: "Packet pickup",
      times: [
        { day: "Friday, March 12", time: "4:00–6:00 PM" },
        { day: "Saturday, March 13", time: "9:00 AM–12:00 PM" },
      ],
      address: "Hotel Solea, 5420 Grand Pacific Dr, Carlsbad, CA 92008",
      directionsLabel: "Get directions",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Hotel+Solea%2C+5420+Grand+Pacific+Dr%2C+Carlsbad%2C+CA+92008",
      body: [
        "There is no day-of packet pickup. All runners must pick up their bib and T-shirt at packet pickup. Anyone can pick up your packet for you.",
        "*You can add day-of packet pickup for $10 during registration.",
      ],
    },
    raceDay: {
      // Shown as "Race day: Sunday, March 14"
      headline: "Race day:",
      dateShort: "Sunday, March 14",
      schedule: [
        { time: "6:45 AM", what: "Gates open" },
        { time: "6:45–7:15 AM", what: "Day-of registration (new entries only)" },
        { time: "7:30 AM", what: "Race starts" },
        { time: "8:45 AM", what: "Course closes" },
      ],
      directionsLabel: "Get directions",
      note: "Enter at the Palomar Airport Road gate. Parking in the main lot is free.",
    },
  },

  course: {
    headline: "The Course",
    photo: {
      phone: { src: "/images/photos/course-phone.jpg", width: 936, height: 2026, alt: "A shamrock cut into the flower rows, seen from above" },
      desktop: { src: "/images/photos/course-desktop.jpg", width: 2200, height: 1500, alt: "The course path crossing the flower fields, seen from above" },
    } satisfies ArtPhoto,
    lead: "**The course closes at 8:45 AM**, before The Flower Fields opens to the public.",
    body: "Warm up on the main dirt paths only, and please stay out of the flower rows.",
    routeButton: { label: "View the route on MapMyRun", url: "https://www.mapmyrun.com/routes/view/6686074683/" },
    // Placeholder: says 2026 and shows the old packet pickup. Replace before launch.
    map: { src: "/images/course-map-2026-placeholder.png", width: 1080, height: 1350, alt: "2026 course map" },
  },

  get: {
    fields: {
      headline: "Run the fields before anyone else.",
      text: "A 5K through the ranunculus with ocean views, before the gates open.",
      photo: {
        phone: { src: "/images/photos/flower-rows-phone.jpg", width: 1170, height: 1400, alt: "A path between rows of orange and yellow ranunculus" },
        desktop: { src: "/images/photos/flower-rows-desktop.jpg", width: 2200, height: 1467, alt: "A path between rows of orange and yellow ranunculus" },
      } satisfies ArtPhoto,
    },
    stay: {
      headline: "Stay all day.",
      text: "Your entry includes admission to The Flower Fields after the race.",
      photo: {
        phone: { src: "/images/photos/flower-bands-phone.jpg", width: 1170, height: 1400, alt: "Bands of pink, white, yellow and orange flowers from above" },
        desktop: { src: "/images/photos/flower-bands-desktop.jpg", width: 2200, height: 1500, alt: "Bands of pink, white, yellow and orange flowers from above" },
      } satisfies ArtPhoto,
    },
    gear: {
      headline: "Take home the gear.",
      text: "Fields of Luck T-shirt and finisher medal.",
      shirt: {
        phone: { src: "/images/photos/race-shirt-phone.jpg", width: 900, height: 1200, alt: "Green Fields of Luck race T-shirt" },
        desktop: { src: "/images/photos/race-shirt-desktop.jpg", width: 1200, height: 1300, alt: "Green Fields of Luck race T-shirt" },
      } satisfies ArtPhoto,
      medal: {
        phone: { src: "/images/photos/medal-phone.jpg", width: 900, height: 1200, alt: "Fields of Luck 5K finisher medal" },
        desktop: { src: "/images/photos/medal-desktop.jpg", width: 1200, height: 1300, alt: "Fields of Luck 5K finisher medal" },
      } satisfies ArtPhoto,
    },
  },

  giving: {
    headline: "Giving back.",
    text: "Every Fields of Luck race supports a local cause. Our 2027 charity partner will be announced soon.",
    photo: {
      phone: { src: "/images/photos/volunteers-phone.jpg", width: 1170, height: 1170, alt: "Volunteers holding finisher medals" },
      desktop: { src: "/images/photos/volunteers-desktop.jpg", width: 1500, height: 1500, alt: "Volunteers holding finisher medals" },
    } satisfies ArtPhoto,
  },

  faq: {
    headline: "FAQ",
    items: [
      {
        question: "What should I know for race day?",
        answer:
          "Fields of Luck starts at 7:30 AM on Sunday, March 14, 2027, at The Flower Fields at Carlsbad Ranch (5704 Paseo del Norte, Carlsbad, CA 92008). Gates open at 6:45 AM; enter through the Palomar Airport Road gate. Bring your bib. Packet pickup is before race day unless you added $10 day-of pickup at registration.",
        linkAfter: {
          label: "Get directions",
          url: "https://www.google.com/maps/dir/?api=1&destination=The+Flower+Fields%2C+5704+Paseo+del+Norte%2C+Carlsbad%2C+CA+92008",
        } as Link | undefined,
      },
      { question: "Is there parking?", answer: "Yes. Free parking is available in The Flower Fields main lot." },
      {
        question: "Where is packet pickup?",
        answer:
          "Hotel Solea, 5420 Grand Pacific Dr, Carlsbad, CA 92008. Friday, March 12, 4:00–6:00 PM and Saturday, March 13, 9:00 AM–12:00 PM. All runners must pick up their bib and T-shirt at packet pickup. Anyone may pick up your packet with your Race Roster receipt. There is no day-of packet pickup unless you add it for $10 during registration.",
      },
      { question: "Can I register on race day?", answer: "Yes, from 6:45 to 7:15 AM at The Flower Fields." },
      {
        question: "Tell me about the course.",
        answer:
          "Chip-timed 5K, two loops. You pass under the Start/Finish arch three times: start, end of lap 1 (stay RIGHT), and finish (stay LEFT). The course closes at 8:45 AM. Please warm up on the main dirt paths and stay out of the flower rows.",
      },
      {
        question: "Are strollers and pets allowed?",
        answer: "Strollers are welcome; please start toward the back. Dogs and other pets are not permitted.",
      },
      {
        question: "Can friends and family watch?",
        answer: "Yes. Spectators need a spectator pass to enter The Flower Fields. [Get passes here.]({registerUrl})",
      },
      { question: "Are there family or group discounts?", answer: "Yes. [Email us](#discount) to ask." },
      {
        question: "What happens after the race?",
        answer: "Water and fruit at the finish, and food and drink vendors at the post-race Expo at the Pavilion Stage.",
      },
      {
        question: "Can I stay at The Flower Fields after my run?",
        answer: "Yes. Your registration includes admission to The Flower Fields.",
      },
      { question: "Can I exchange my shirt size?", answer: "After the race, only if sizes remain." },
      {
        question: "Can I get a refund?",
        answer: "Registrations are non-refundable unless protection was purchased at checkout.",
      },
    ] as { question: string; answer: string; linkAfter?: Link }[],
  },

  partners: {
    headline: "Thank you to our partners.",
    items: [
      {
        name: "The Flower Fields",
        url: "https://www.theflowerfields.com/",
        logo: { src: "/images/logos/the-flower-fields.png", width: 900, height: 483, alt: "The Flower Fields" },
      },
      {
        name: "Hotel Solea",
        url: "https://www.thehotelsolea.com/",
        logo: { src: "/images/logos/hotel-solea.png", width: 800, height: 320, alt: "Hotel Solea" },
      },
    ],
    sponsorText: "Interested in sponsoring Fields of Luck?",
    sponsorLink: { label: "Get in touch.", url: "/#contact" },
  },

  recap: {
    headline: "2026: The First Fields of Luck",
    carousel: [
      { src: "/images/recap/01-crowd.jpg", width: 1680, height: 1120, alt: "The 2026 start crowd from straight above" },
      { src: "/images/recap/03-friends.jpg", width: 1680, height: 1120, alt: "Friends in green race shirts running past the flowers" },
      { src: "/images/recap/04-hat.jpg", width: 840, height: 1120, alt: "A runner in a green checked shirt and bucket hat" },
      { src: "/images/recap/05-field.jpg", width: 1680, height: 1120, alt: "The start area and fields from above" },
      { src: "/images/recap/07-pack.jpg", width: 1680, height: 1120, alt: "A group of runners on the dirt path" },
      { src: "/images/recap/08-medal.jpg", width: 840, height: 1120, alt: "A finisher taking a photo with a medal" },
      { src: "/images/recap/10-finish.jpg", width: 840, height: 1120, alt: "A finisher receiving a medal" },
    ] as Photo[],
    links: [
      { label: "2026 race results", url: "https://results.raceroster.com/v2/en-US/results/3kdcddfw7bsqryna/results" },
      { label: "Full 2026 photo gallery", url: "/gallery" },
    ] as Link[],
    newsLabel: "In the news",
    news: [
      { label: "Very North County", url: "https://verynorthcounty.com/carlsbads-flower-fields-to-host-first-5k-race-this-spring/" },
      {
        label: "CBS 8",
        url: "https://www.cbs8.com/article/news/local/carlsbad-flower-fields-open-in-march-with-early-blooms-new-attractions/509-bf8e5cf0-1d8c-41a3-9d81-047230d20998",
      },
      { label: "KPBS", url: "https://www.kpbs.org/events/2026/03/15/fields-of-luck-5k-at-the-flower-fields" },
    ] as Link[],
  },

  // The gallery's photos live only in Sanity; without it the page shows just the headline.
  gallery: {
    headline: "2026 Photo Gallery",
    photos: [] as Photo[],
  },

  contact: {
    headline: "Questions? Send us a note.",
    text: "We’re here to help.",
    fields: { name: "Name", email: "Email", message: "Message" },
    button: "Send",
    photo: {
      phone: { src: "/images/photos/ranunculus-phone.jpg", width: 1170, height: 1100, alt: "Ranunculus blooms up close" },
      desktop: { src: "/images/photos/ranunculus-desktop.jpg", width: 1500, height: 1700, alt: "Ranunculus blooms up close" },
    } satisfies ArtPhoto,
  },

  footer: {
    links: [
      { label: "Home", to: "/#home" },
      { label: "Register", to: "{registerUrl}" },
      { label: "FAQ", to: "/#faq" },
      { label: "Partners", to: "/partners" },
      { label: "Contact", to: "/#contact" },
    ],
    signupLabel: "Keep up with race updates and future events",
    signupPlaceholder: "Email",
    signupButton: "Sign up",
  },
};

export type SiteContent = typeof site;

// Not editable in the CMS. Written for the prototype; Jason still needs to approve them.
export const formMessages = {
  nameMissing: "Enter your name.",
  emailMissing: "Enter your email.",
  emailInvalid: "Enter an email like name@example.com.",
  messageMissing: "Enter a message.",
  contactSent: "Thanks. Your message is on its way.",
  signupDone: "You’re signed up.",
  peopleMissing: "Enter how many people.",
  // Family and group discount form, opened by any "#discount" link in the copy
  passesHeadline: "Group discounts",
  passesPeople: "How many people?",
  passesButton: "Send",
  passesSent: "Thanks! A discount code is on the way.",
  // Emailed to the visitor right after they send the form
  passesEmail: "Thanks for asking about Fields of Luck 5K group discounts. A discount code is on the way.",
  // Proposed. Shown when nothing could be sent, including while no destination is set up.
  sendFailed: "Sorry, that didn’t send. Please try again later.",
};
