import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const ibmPlex = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-ibm-plex", display: "swap" });

export const metadata: Metadata = {
  title: "Shop RDC — Le commerce congolais, à portée de clic",
  description: "Découvrez les boutiques, marques, produits et services qui font vivre le commerce en République démocratique du Congo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body className={ibmPlex.variable}>{children}</body></html>;
}
