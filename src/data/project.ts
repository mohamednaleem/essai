const imageBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const exteriorImage = (name: string) => {
  const path = `${imageBasePath}/images/optimized/exterior/${name}`;
  return {
    src: `${path}.webp`,
    srcSet: `${path}-768.webp 768w, ${path}-1280.webp 1280w, ${path}.webp 2048w`,
  };
};

export const project = {
  name: "ESSAI Apartments",
  developer: "Peacock Constructions",
  tagline: "Modern Living. Timeless Design.",
  address: "501C, 1st Lane, Welisara Watte, Mahabage, Sri Lanka",
  proximity: "Approximately 50 yards from Colombo–Negombo Road",
  mapUrl:
    "https://www.google.com/maps/place/Welisara+Watta+1st+Ln,+Ragama,+Sri+Lanka/@7.0224942,79.9010395,18.25z/data=!4m10!1m2!2m1!1s501C,+1st+Lane,+Welisara+Watte,+Mahabage,+Sri+Lanka!3m6!1s0x3ae2f79ee224b2b9:0xa1cd8a8c5a70cb8d!8m2!3d7.0221199!4d79.9020264!15sCjM1MDFDLCAxc3QgTGFuZSwgV2VsaXNhcmEgV2F0dGUsIE1haGFiYWdlLCBTcmkgTGFua2GSAQVyb3V0ZeABAA!16s%2Fg%2F11frsfrb94?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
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
    ...exteriorImage("IMG20260501102809"),
    alt: "Elevated view of the ESSAI Apartments front elevation, with balconies and a pale facade",
    eyebrow: "A residential address in Mahabage",
    title: "A considered place to",
    highlight: "call home.",
    description:
      "Discover ESSAI Apartments by Peacock Constructions, at Welisara Watte, Mahabage.",
  },
  {
    ...exteriorImage("IMG20260501102805"),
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
  srcSet?: string;
  alt: string;
  title: string;
  category: GalleryCategory;
}[] = [
  {
    ...exteriorImage("IMG20260501102453"),
    alt: "Close view of the apartment facade partly framed by palm leaves",
    title: "A view across the facade",
    category: "Architecture",
  },
  {
    ...exteriorImage("IMG20260501102933"),
    alt: "Front elevation of the apartment building, seen beyond overhead utility wires",
    title: "The front elevation",
    category: "Architecture",
  },
  {
    ...exteriorImage("IMG20260501103054"),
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
