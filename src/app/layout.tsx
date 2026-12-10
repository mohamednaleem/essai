import type { Metadata, Viewport } from "next";
import "swiper/css";
import "swiper/css/a11y";
import "swiper/css/effect-fade";
import "swiper/css/keyboard";
import "./globals.css";

export const metadata: Metadata = {
  title: "ESSAI Apartments | Peacock Constructions",
  description:
    "Discover ESSAI Apartments by Peacock Constructions — thoughtfully planned residences in Mahabage, Sri Lanka.",
  applicationName: "ESSAI Apartments",
  openGraph: {
    title: "ESSAI Apartments | Peacock Constructions",
    description:
      "Modern Living. Timeless Design. Explore two- and three-bedroom residences in Mahabage.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f0e8",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
