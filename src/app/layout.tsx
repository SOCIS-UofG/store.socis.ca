import { type Metadata, type Viewport } from "next";
import { type ReactNode } from "react";
import { getLinks } from "@/server/siteLinks";
import { Shell } from "@/ui/Shell";
import { SITES } from "@/ui/sites";

export const viewport: Viewport = { themeColor: "#0b0b0c" };

export const metadata: Metadata = {
  metadataBase: new URL(SITES.store),
  title: { default: "Store | SOCIS", template: "%s | SOCIS" },
  description:
    "Merch from SOCIS, the computer science society at the University of Guelph.",
  openGraph: { siteName: "SOCIS", type: "website" },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Shell site="store" links={await getLinks()}>
      {children}
    </Shell>
  );
}
