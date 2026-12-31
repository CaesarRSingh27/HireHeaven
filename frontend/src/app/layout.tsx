import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import "./identity.css";
import "./design-system.css";
import NavBar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { AppProvider } from "@/context/AppContext";
import ClerkAuthProvider from "@/components/auth/clerk-auth-provider";
import RezeChat from "@/components/reze-chat";
import SiteFooter from "@/components/site-footer";
import PageTransition from "@/components/page-transition";
import ArrivalScreen from "@/components/arrival-screen";

export const metadata: Metadata = {
  title: "HireHeaven | Find your next opportunity",
  description:
    "Discover roles, meet ambitious teams, and use thoughtful AI tools to make your next career move.",
  icons: { icon: "/hireheaven-mark.svg" },
};

const manrope = Manrope({ subsets: ["latin"], variable: "--font-ui", display: "swap" });
const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const editorialFont = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-editorial",
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-palette="moss" suppressHydrationWarning>
      <body className={`${manrope.variable} ${displayFont.variable} ${editorialFont.variable}`}>
        <ClerkAuthProvider>
          <AppProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
            >
              <NavBar />
              <ArrivalScreen />
              <PageTransition>{children}</PageTransition>
              <SiteFooter />
              <RezeChat />
            </ThemeProvider>
          </AppProvider>
        </ClerkAuthProvider>
      </body>
    </html>
  );
}
