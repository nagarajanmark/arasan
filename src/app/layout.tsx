import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import SmoothScrollProvider from "@/components/common/SmoothScrollProvider";
import CustomCursor from "@/components/common/CustomCursor";
import { HOTEL_INFO } from "@/data/hotelData";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arasanresidency.com"),
  title: {
    default: "Arasan Residency | Luxury Boutique Hotel in Kotagiri, Nilgiris",
    template: "%s | Arasan Residency Kotagiri",
  },
  description:
    "Experience luxury mountain hospitality at Arasan Residency, Kotagiri, The Nilgiris. Premium rooms, suites, scenic hill views, peaceful gardens, and personalized warmth in Tamil Nadu.",
  keywords: [
    "Arasan Residency",
    "Kotagiri hotels",
    "luxury stay Kotagiri",
    "Nilgiris resort",
    "family friendly stay Kotagiri",
    "best hotel in Kotagiri",
    "Kotagiri rooms booking",
    "Ooty Kotagiri accommodation",
  ],
  authors: [{ name: "Arasan Residency" }],
  creator: "Arasan Residency",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://arasanresidency.com",
    title: "Arasan Residency | A Serene Escape in the Heart of Kotagiri",
    description:
      "Discover tranquility, panoramic hill vistas, and boutique comfort at Arasan Residency, Kotagiri, The Nilgiris.",
    siteName: "Arasan Residency",
    images: [
      {
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Arasan Residency Kotagiri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arasan Residency | Boutique Stay in Kotagiri",
    description: "Discover comfort, tranquility, and unforgettable moments in the Nilgiris.",
    images: ["https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": ["Hotel", "LodgingBusiness"],
    name: HOTEL_INFO.name,
    description:
      "Boutique hotel in Kotagiri, Nilgiris providing premium rooms, suites, mountain terrace views, and peaceful gardens.",
    url: "https://arasanresidency.com",
    telephone: HOTEL_INFO.phones[0].number,
    email: HOTEL_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: HOTEL_INFO.address.line1,
      addressLocality: HOTEL_INFO.address.city,
      addressRegion: HOTEL_INFO.address.state,
      postalCode: HOTEL_INFO.address.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: HOTEL_INFO.coordinates.lat,
      longitude: HOTEL_INFO.coordinates.lng,
    },
    priceRange: "₹2500 - ₹6500",
    checkinTime: HOTEL_INFO.checkInTime,
    checkoutTime: HOTEL_INFO.checkOutTime,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Garden", value: true },
      { "@type": "LocationFeatureSpecification", name: "Terrace", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "24-Hour Hot Water", value: true },
    ],
  };

  return (
    <html lang="en" className={`${roboto.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#f6f7f4] text-[#10291a] selection:bg-[#4f8a12] selection:text-white">
        <SmoothScrollProvider>
          <CustomCursor />
          <Navbar />
          <main className="flex-grow relative">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
