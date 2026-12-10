const imageBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const project = {
  name: "ESSAI Apartments",
  developer: "Peacock Constructions",
  tagline: "Modern Living. Timeless Design.",
  address: "501C, 1st Lane, Welisara Watte, Mahabage, Sri Lanka",
  proximity: "Approximately 50 yards from Colombo–Negombo Road",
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
    src: `${imageBasePath}/images/exterior/IMG20260501102809.jpg`,
    alt: "Elevated view of the ESSAI Apartments front elevation, with balconies and a pale facade",
    eyebrow: "A residential address in Mahabage",
    title: "A considered place to",
    highlight: "call home.",
    description:
      "Discover ESSAI Apartments by Peacock Constructions, at Welisara Watte, Mahabage.",
  },
  {
    src: `${imageBasePath}/images/exterior/IMG20260501102805.jpg`,
    alt: "Angled view of the ESSAI Apartments building and its rows of balconies",
    eyebrow: "Modern Living. Timeless Design.",
    title: "Everyday living,",
    highlight: "thoughtfully planned.",
    description:
      "Explore two- and three-bedroom residences near Colombo–Negombo Road.",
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

export type GalleryCategory = "Architecture" | "Interiors" | "Bathroom";

export const galleryImages: {
  src: string;
  alt: string;
  title: string;
  category: GalleryCategory;
}[] = [
  {
    src: `${imageBasePath}/images/exterior/IMG20260501102453.jpg`,
    alt: "Close view of the apartment facade partly framed by palm leaves",
    title: "A view across the facade",
    category: "Architecture",
  },
  {
    src: `${imageBasePath}/images/exterior/IMG20260501102933.jpg`,
    alt: "Front elevation of the apartment building, seen beyond overhead utility wires",
    title: "The front elevation",
    category: "Architecture",
  },
  {
    src: `${imageBasePath}/images/exterior/IMG20260501103054.jpg`,
    alt: "Angled view of the apartment building with a vehicle visible in the covered ground-floor area",
    title: "Ground-floor parking area",
    category: "Architecture",
  },
  {
    src: `${imageBasePath}/images/bedrooms/IMG-20260502-WA0064.jpg`,
    alt: "Unfurnished tiled room with sliding balcony doors still covered in protective film",
    title: "A bright, open room",
    category: "Interiors",
  },
  {
    src: `${imageBasePath}/images/bedrooms/IMG-20260502-WA0065.jpg`,
    alt: "Unfurnished tiled room photographed toward sliding balcony doors with protective film",
    title: "Room detail",
    category: "Interiors",
  },
  {
    src: `${imageBasePath}/images/bedrooms/IMG-20260502-WA0070.jpg`,
    alt: "Interior doorway looking into a bathroom with a toilet and shower enclosure",
    title: "Bathroom entrance",
    category: "Interiors",
  },
  {
    src: `${imageBasePath}/images/bedrooms/IMG-20260502-WA0084.jpg`,
    alt: "Unfurnished tiled room with a sliding balcony door and protective film on the glass",
    title: "A quiet interior",
    category: "Interiors",
  },
  {
    src: `${imageBasePath}/images/bathrooms/IMG-20260502-WA0057.jpg`,
    alt: "Bathroom with vanity, toilet, tiled floor, and glass shower enclosure",
    title: "Bathroom fittings",
    category: "Bathroom",
  },
];

export const whatsappHref = (message: string) =>
  `https://wa.me/${project.whatsappNumber}?text=${encodeURIComponent(message)}`;
