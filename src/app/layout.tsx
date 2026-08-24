import type { Metadata } from "next";
import { Familjen_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import CookieBanner from "@/components/layout/CookieBanner";
import ToastProvider from "@/components/ui/ToastProvider";

const familjenGrotesk = Familjen_Grotesk({
  variable: "--font-familjen-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "BarberVault — Premium Barber & Salon Tools",
    template: "%s | BarberVault",
  },
  description:
    "Premium barber and salon tools, organizers, and accessories for professionals and home users. Clipper guards, capes, tool organizers, disinfection trays and more.",
  openGraph: {
    title: "BarberVault — Premium Barber & Salon Tools",
    description:
      "Premium barber and salon tools for professionals and home users. Free shipping on orders over $50.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BarberVault — Premium Barber & Salon Tools",
    description:
      "Premium barber and salon tools for professionals and home users.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${familjenGrotesk.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body bg-mist text-ink">
        <ToastProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <CookieBanner />
        </ToastProvider>
      </body>
    </html>
  );
}
