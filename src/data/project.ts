const imageBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const projectImage = (name: string, width = 768, heroWidth?: number) => {
  const path = `${imageBasePath}/images/approved-2026/${name}`;
  return {
    src: `${path}-${width}.webp`,
    srcSet: `${path}-480.webp 480w, ${path}-${width}.webp ${width}w${heroWidth ? `, ${path}-${heroWidth}.webp ${heroWidth}w` : ""}`,
  };
};

export const logoUrl = `${imageBasePath}/images/approved-2026/essai-logo.webp`;
export const videoPosterUrl = projectImage("symmetrical-modern-apartment-facade", 1024).src;

export const project = {
  name: "ESSAI Apartments",
  developer: "Peacock Constructions",
  tagline: "Modern Living. Timeless Design.",
  address: "501C, 1st Lane, Welisara Watte, Mahabage, Sri Lanka",
  proximity: "Approximately 50 yards from Colombo–Negombo Road",
  mapUrl:
    "https://www.google.com/maps/place/Essai+Apartment/@7.022596,79.9010346,18.68z/data=!4m14!1m7!3m6!1s0x3ae2f79ee4b8f441:0x4a0212d79a8153e3!2sPeoples+Hospital!8m2!3d7.0230024!4d79.8999263!16s%2Fg%2F12q4xz7hs!3m5!1s0x3ae2f774e06989c9:0xe4e3f781aec2c48a!8m2!3d7.0226309!4d79.9006298!16s%2Fg%2F11fp37qfrd?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
  phoneNumbers: [
    { display: "0777 801004", international: "+94777801004" },
    { display: "075 8158010", international: "+94758158010" },
  ],
  email: "peacockconstructs@gmail.com",
  whatsappNumber: "94777801004",
  landArea: "22.19 perches",
  landAreaSqFt: "Approximately 6,041 sq. ft.",
  apartmentCount: "12",
  buildingForm: "Ground + 3 residential floors + rooftop",
  verification: "Details are based on the supplied written development brief.",
} as const;

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Residences", href: "#residences" },
  { label: "Features", href: "#features" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
] as const;

export const heroSlides = [
  {
    ...projectImage("symmetrical-modern-apartment-facade", 1024, 1448),
    alt: "Illustrative front view of the apartment building",
    eyebrow: "A residential address in Mahabage",
    title: "A considered place to",
    highlight: "call home.",
    description:
      "Discover ESSAI Apartments by Peacock Constructions, at Welisara Watte, Mahabage.",
  },
  {
    ...projectImage("modern-apartment-facade-in-daylight", 768, 1086),
    alt: "Illustrative view of the apartment facade",
    eyebrow: "Modern Living. Timeless Design.",
    title: "Everyday living,",
    highlight: "thoughtfully planned.",
    description:
      "Explore two- and three-bedroom residences near Colombo–Negombo Road.",
  },
  {
    ...projectImage("modern-living-room-and-kitchen-retreat", 1053, 1468),
    alt: "Illustrative furnished living room and kitchen",
    eyebrow: "Spaces to make your own",
    title: "A place for",
    highlight: "everyday living.",
    description: "Explore the spaces and details of ESSAI Apartments.",
  },
  {
    ...projectImage("modern-bedroom-with-tropical-balcony-views", 768, 1086),
    alt: "Illustrative furnished room with a balcony door",
    eyebrow: "A considered home",
    title: "Room to",
    highlight: "unwind.",
    description: "Discover thoughtfully planned residences in Mahabage.",
  },
  {
    ...projectImage("sage-green-kitchen-with-retro-backsplash", 768, 1086),
    alt: "Illustrative styled kitchen with green cupboards",
    eyebrow: "Details for daily life",
    title: "Made for",
    highlight: "living well.",
    description: "Discover ESSAI Apartments by Peacock Constructions.",
  },
] as const;

export const residences = [
  {
    number: "01",
    bedrooms: "Two bedroom",
    size: "Approx. 875 sq. ft.",
    details: [
      "Two bedrooms",
      "Master bedroom with attached bathroom",
      "Additional common bathroom",
    ],
  },
  {
    number: "02",
    bedrooms: "Three bedroom",
    size: "Approx. 1,000–1,050 sq. ft.",
    details: [
      "Three bedrooms",
      "Master bedroom with attached bathroom",
      "Additional common bathroom",
    ],
  },
] as const;

export const sharedFeatures = [
  "Well-planned layouts",
  "Bright living and dining space",
  "Open-concept kitchen with pantry cupboards",
  "Fully tiled interiors",
  "Modern bathroom fittings",
  "Quality lighting fixtures",
] as const;

export const facilities = [
  {
    number: "01",
    title: "Lift access",
    description: "Lift access to all floors, including the rooftop.",
  },
  {
    number: "02",
    title: "Covered parking",
    description: "Covered parking on the ground floor.",
  },
  {
    number: "03",
    title: "Controlled entry",
    description: "Two remote-controlled entrance gates.",
  },
  {
    number: "04",
    title: "Rooftop",
    description: "Rooftop gym and party space are listed in the project brief.",
  },
] as const;

export type GalleryCategory = "Architecture" | "Interiors" | "Bathroom" | "Facilities";

export const galleryImages: {
  src: string;
  srcSet?: string;
  alt: string;
  title: string;
  category: GalleryCategory;
}[] = [
  {
    ...projectImage("symmetrical-modern-apartment-facade", 1024),
    alt: "Illustrative front view of the apartment facade",
    title: "Front elevation",
    category: "Architecture",
  },
  {
    ...projectImage("modern-apartment-facade-in-daylight"),
    alt: "Illustrative view of the facade under a blue sky",
    title: "Facade view",
    category: "Architecture",
  },
  {
    ...projectImage("bright-modern-shuttered-driveway-facade", 1024),
    alt: "Illustrative view of the entrance and shutters",
    title: "Entrance view",
    category: "Architecture",
  },
  {
    ...projectImage("modern-living-room-and-kitchen-retreat", 1053),
    alt: "Illustrative furnished living room and kitchen",
    title: "Living and kitchen",
    category: "Interiors",
  },
  {
    ...projectImage("warm-minimalist-living-room"),
    alt: "Illustrative furnished living room",
    title: "Living room",
    category: "Interiors",
  },
  {
    ...projectImage("clean-empty-room-with-diamond-wall-light"),
    alt: "Illustrative empty room with a wall light",
    title: "Room view",
    category: "Interiors",
  },
  {
    ...projectImage("modern-room-with-palm-reflected-glass-door"),
    alt: "Illustrative room with sliding glass doors and palm trees beyond",
    title: "Room and balcony",
    category: "Interiors",
  },
  {
    ...projectImage("modern-bedroom-with-tropical-balcony-views"),
    alt: "Illustrative furnished bedroom with balcony doors",
    title: "Bedroom styling",
    category: "Interiors",
  },
  {
    ...projectImage("bright-modern-room-with-glass-balcony-door"),
    alt: "Illustrative empty room with balcony doors",
    title: "Balcony doors",
    category: "Interiors",
  },
  {
    ...projectImage("blurred-city-view-through-bedroom-doors"),
    alt: "Illustrative furnished bedroom with sliding doors",
    title: "Bedroom view",
    category: "Interiors",
  },
  {
    ...projectImage("bright-minimalist-room-with-sliding-glass-door"),
    alt: "Illustrative empty room with sliding doors",
    title: "Room with sliding doors",
    category: "Interiors",
  },
  {
    ...projectImage("sunlit-minimalist-bedroom-retreat"),
    alt: "Illustrative furnished room with balcony doors",
    title: "Bedroom and balcony",
    category: "Interiors",
  },
  {
    ...projectImage("minimalist-interior-with-open-wooden-door"),
    alt: "Illustrative empty room with open wooden door",
    title: "Interior doorway",
    category: "Interiors",
  },
  {
    ...projectImage("modern-warm-toned-hallway"),
    alt: "Illustrative hallway with wooden doors",
    title: "Hallway",
    category: "Interiors",
  },
  {
    ...projectImage("modern-wood-tile-hallway-remodel"),
    alt: "Illustrative hallway with stairs and wood-toned floor",
    title: "Hallway and stairs",
    category: "Interiors",
  },
  {
    ...projectImage("smooth-sage-green-kitchen-peninsula"),
    alt: "Illustrative green kitchen and peninsula",
    title: "Kitchen view",
    category: "Interiors",
  },
  {
    ...projectImage("sage-green-kitchen-with-retro-backsplash"),
    alt: "Illustrative styled green kitchen",
    title: "Kitchen styling",
    category: "Interiors",
  },
  {
    ...projectImage("chatgpt-image-dec-11-2026-09-19-20-am"),
    alt: "Illustrative bathroom with vanity and shower enclosure",
    title: "Bathroom view",
    category: "Bathroom",
  },
  {
    ...projectImage("warm-contemporary-spa-bathroom"),
    alt: "Illustrative styled bathroom with vanity and shower enclosure",
    title: "Bathroom styling",
    category: "Bathroom",
  },
  {
    ...projectImage("bright-parking-garage-with-suzuki-hatchback", 1024),
    alt: "Illustrative covered parking area with a car",
    title: "Covered parking",
    category: "Facilities",
  },
  {
    ...projectImage("geometric-rooftop-terrace-retreat"),
    alt: "Illustrative rooftop view with tables",
    title: "Rooftop view",
    category: "Facilities",
  },
];

export const whatsappHref = (message: string) =>
  `https://wa.me/${project.whatsappNumber}?text=${encodeURIComponent(message)}`;
