import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { azienda } from "@/content/site";

const barlow = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: { default: `${azienda.nome} | ${azienda.payoff}`, template: `%s | ${azienda.nome}` },
  description:
    "Prodotti chimici, materie prime, gestione e manutenzione per impianti di biogas e biometano.",
  // Fase di anteprima: chiede ai motori di ricerca di non indicizzare il sito.
  // TOGLIERE quando si pubblica la versione definitiva su egsfacilities.it.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${barlow.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
