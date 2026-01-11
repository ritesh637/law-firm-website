import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DisclaimerModal from "@/components/DisclaimerModal";
import WhatsAppButton from "@/components/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "LexTrust Law | Trusted Legal Advisors",
  description:
    "LexTrust Law is a leading law firm offering expert legal services across Punjab, Haryana, Chandigarh & Himachal Pradesh.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} font-inter`}>
        <Navbar />
        {children}
        <DisclaimerModal />
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}
