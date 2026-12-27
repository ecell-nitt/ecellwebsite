import { ObserverGuard } from "@/components/ObserverGuard";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import MobileHeroEnhancer from "../components/MobileHeroEnhancer";
import ImpactRowLock from "../components/ImpactRowLock";
import { fontVariables } from "./fonts";
import type { Metadata } from "next";
import CustomCursor from "@/components/CustomCursor";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./design-polish.css";

const display = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "E-Cell NIT Trichy",
  description: "The Entrepreneurship Cell of NIT Tiruchirappalli, the campus home for student founders.",
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ObserverGuard />
        <ErrorBoundary>
        <CustomCursor />{children}        
        <ImpactRowLock />
        <MobileHeroEnhancer />
              </ErrorBoundary>
</body>
    </html>
  );
}

