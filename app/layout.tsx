import type { Metadata } from "next";
import "./globals.css";

/* ------------------------------------------------------------------
   Typeface

   The site currently uses the system sans so it builds with no
   network access. To use a real typeface, uncomment the three
   marked lines below and run `npm run dev`. IBM Plex Sans suits the
   subject matter — it was designed for enterprise software, which is
   what most of your work is.

   import { IBM_Plex_Sans } from "next/font/google";
   const display = IBM_Plex_Sans({
     subsets: ["latin"],
     weight: ["400", "500", "600"],
     variable: "--font-display",
   });

   Then add className={display.variable} to the <html> tag.
------------------------------------------------------------------ */

export const metadata: Metadata = {
  title: "Sangam Kumar — Full stack developer, Hamilton NZ",
  description:
    "Full stack developer in Hamilton, New Zealand. React, React Native, TypeScript and Node. ERP systems, field service apps and merchant platforms.",
  openGraph: {
    title: "Sangam Kumar — Full stack developer",
    description:
      "React, React Native, TypeScript and Node. Based in Hamilton, New Zealand with full work rights.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-NZ">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
