import { League_Spartan, Nunito } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import type { Locale } from "@/lib/i18n";
import "@/app/globals.css";

const display = League_Spartan({ variable: "--font-spartan", subsets: ["latin"] });
const body = Nunito({ variable: "--font-nunito", subsets: ["latin"] });

/** Kerangka halaman yang dipakai layout Indonesia dan Inggris. */
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd locale={locale} />
        <Header locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
