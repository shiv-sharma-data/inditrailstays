/* ==========================================================================
   IndiTrail Stays - SITE CONTENT
   --------------------------------------------------------------------------
   Edit the text below to change what the website says. You don't need to
   touch any other file. Keep the quotes "..." and commas as they are.
   Leave a contact field as "" (empty) to hide that button on the site.
   ========================================================================== */

window.SITE = {
  name: "IndiTrail Stays",
  tagline: "Private jacuzzi stays in the heart of Gurugram",
  area: "Sushant Lok, Gurugram, Haryana",

  // ---- Contact (fill these in; empty = hidden) ----
  whatsapp: "919599930092",                                // country code + number, digits only
  phone: "+91 95999 30092",                                // shown as written
  email: "IndiTrail.in@gmail.com",
  instagram: "https://www.instagram.com/inditrailstays/",

  airbnbHost: "https://www.airbnb.co.uk/users/show/138847156",
  googleProfile: "https://share.google/ctUtjt4gwGR6Y0eNj",   // our Google Maps listing

  // ---- Guest reviews (copied from Google; add new ones at the top) ----
  // stars: 1-5 · stay: optional slug ("skyluxe", "sunluxe", "cinema-suite") to also show it on that stay's page
  reviews: [
    { name: "Shilpi S.", stars: 5, source: "google", text: "Amazing place to stay if you just want to chill and explore the city. Eatery, clubs and local market all nearby. Would love to stay again when in city." },
    { name: "Swati S.", stars: 5, source: "google", text: "Beautiful jacuzzi stays" },
    { name: "Naresh S.", stars: 5, source: "google", text: "Very beautiful place for stay." },
  ],

  // Places shown in the "Location" section
  nearby: [
    // Distances are approximate road distances from Sushant Lok 1 (confirmed OK by owner 2026-12-03).
    { name: "Golf Course Road", note: "Offices, malls & cafés", dist: "~1.5 km", time: "5 min drive" },
    { name: "Galleria Market", note: "Cafés, shopping & street food", dist: "~2.5 km", time: "8 min drive" },
    { name: "HUDA City Centre Metro", note: "Yellow Line to Delhi", dist: "~3 km", time: "10 min drive" },
    { name: "Cyber Hub", note: "Dining, bars & nightlife", dist: "~6 km", time: "15 min drive" },
    { name: "Cyber City business district", note: "Gurugram's main corporate hub", dist: "~6 km", time: "15 min drive" },
  ],

  occasions: [
    { icon: "heart", title: "Couples' getaways", text: "Private, quiet and made for two: just you, the jacuzzi and the city lights." },
    { icon: "cake", title: "Birthdays & anniversaries", text: "Celebrate somewhere special without leaving Gurugram." },
    { icon: "sun", title: "Weekend staycations", text: "Swap the commute for a soak, a movie and a slow morning coffee." },
    { icon: "briefcase", title: "Work trips", text: "Fast Wi-Fi, a proper bed and minutes from the business hubs." },
  ],

  faqs: [
    { q: "Are the jacuzzis private?", a: "Yes. Every stay is an entire apartment and the jacuzzi belongs to your stay alone; nothing is shared with other guests." },
    { q: "How do I book?", a: "The easiest way is to book direct with us: tap \"Book direct on WhatsApp\", send your dates and number of guests, and we'll confirm availability and price. Prefer Airbnb? Every stay can also be booked there." },
    { q: "Where exactly are you?", a: "All three stays are in Sushant Lok, Gurugram: about 5 minutes from Golf Course Road, 8 minutes from Galleria Market and 15 minutes from Cyber Hub and Cyber City. The exact address is shared after booking." },
    { q: "Can we celebrate a special occasion?", a: "Absolutely. Our stays are loved for birthdays, anniversaries and proposals. Message us before you arrive and we'll help make it memorable." },
    { q: "Can I bring my pet?", a: "Yes! All three stays are pet-friendly. SunLuxe welcomes up to 2 pets, and SkyLuxe and the Cinema Suite welcome 1. Just mention your pet when you book, and feel free to WhatsApp us with any questions." },
  ],
};

/* ---- The stays -----------------------------------------------------------
   slug      = the page name (e.g. skyluxe -> skyluxe.html). Don't change.
   photos    = how many photos are in assets/img/stays/<slug>/ (set automatically)
   ------------------------------------------------------------------------- */
window.STAYS = [
  {
    slug: "skyluxe",
    name: "SkyLuxe Jacuzzi Retreat",
    short: "SkyLuxe",
    signature: "Open-sky rooftop jacuzzi",
    locality: "Sushant Lok, Sector 43",
    type: "Entire apartment",
    guests: 4, bedrooms: 1, beds: 1, baths: 1,
    reviews: 25,
    pets: 1,             // max pets allowed (0 = no pets)
    airbnb: "https://www.airbnb.co.uk/rooms/1331838859775923183",
    intro: "Experience a unique private open-sky jacuzzi in Gurgaon, perfect for staycations and weekend escapes, with every comfort and a prime location.",
    description: [
      "Your own rooftop garden: a private jacuzzi with ambient lighting, a hanging swing chair and cozy seating among the greenery, all under the open sky.",
      "Inside, elegant interiors with a plush bedroom, a lounge area and a fully equipped kitchen. Cyber Hub, Galleria Market, cafés and nightlife are all close by.",
    ],
    highlights: [
      "Private rooftop jacuzzi with ambient lighting",
      "Garden seating & swing chair under the open sky",
      "Elegant interiors with a separate lounge",
      "Fully equipped kitchen",
    ],
    amenities: ["Private jacuzzi", "Rooftop garden", "Wi-Fi", "Air conditioning", "TV", "Full kitchen", "Fridge", "Microwave"],
  },
  {
    slug: "sunluxe",
    name: "SunLuxe Jacuzzi with Outdoor Patio",
    short: "SunLuxe",
    signature: "Private sundeck jacuzzi",
    locality: "Sushant Lok",
    type: "Entire rental unit",
    guests: 4, bedrooms: 1, beds: 1, baths: 1,
    reviews: 21,
    pets: 2,
    airbnb: "https://www.airbnb.co.uk/rooms/1728821363204844421",
    intro: "Escape to a one-of-a-kind private sundeck with an outdoor jacuzzi, cozy lounge seating and lush greenery: the perfect getaway with complete privacy.",
    description: [
      "Relax in a 1-bedroom retreat with a double bed, stylish in-room sofa seating and a cozy living area that flows into the bedroom.",
      "Step outside to your private patio with comfortable outdoor seating, perfect for morning coffee or a peaceful evening. Ideal for couples, families, celebrations or business travellers.",
    ],
    highlights: [
      "Private sundeck with outdoor jacuzzi",
      "Patio lounge surrounded by greenery",
      "Open-plan bedroom & living area",
      "Kitchen with fridge and microwave",
    ],
    amenities: ["Private jacuzzi", "Outdoor patio", "Wi-Fi", "Air conditioning", "TV", "Kitchen", "Fridge", "Microwave", "Sofa seating"],
  },
  {
    slug: "cinema-suite",
    name: "Jacuzzi & Projector Suite",
    short: "Cinema Suite",
    signature: "Heated jacuzzi + home theatre",
    locality: "Sushant Lok",
    type: "Entire apartment",
    guests: 3, bedrooms: 1, beds: 1, baths: 1,
    reviews: 8,
    pets: 1,
    airbnb: "https://www.airbnb.co.uk/rooms/1732428783916264615",
    intro: "A stylish private retreat designed for the perfect staycation: a spacious heated jacuzzi, your own home theatre and a cozy, luxurious space made for couples and special occasions.",
    description: [
      "Unwind in a spacious heated jacuzzi, then settle in for an immersive movie night on the big-screen projector in your private home theatre.",
      "Quiet, cozy and luxurious, with high-speed Wi-Fi, a kitchenette, air conditioning and premium amenities. Close to Cyber Hub, Golf Course Road and Gurgaon's main attractions.",
    ],
    highlights: [
      "Spacious heated jacuzzi in the suite",
      "Private home theatre with projector",
      "Designed for couples & celebrations",
      "Kitchenette & high-speed Wi-Fi",
    ],
    amenities: ["Heated jacuzzi", "Projector & screen", "High-speed Wi-Fi", "Air conditioning", "Kitchenette", "Fridge", "Lounge sofa"],
  },
];
