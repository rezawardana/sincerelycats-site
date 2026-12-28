import type { Metadata } from "next";
import { League_Spartan, Nunito } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const display = League_Spartan({ variable: "--font-spartan", subsets: ["latin"] });
const body = Nunito({ variable: "--font-nunito", subsets: ["latin"] });

export const metadata: Metadata = { title: "404 | Sincerely, Cats" };

export default function GlobalNotFound() {
  return (
    <html lang="id" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="grid min-h-full place-content-center gap-4 px-4 text-center font-sans">
        <h1 className="font-display text-4xl font-bold">Halaman tidak ditemukan</h1>
        <p lang="en">Page not found</p>
        <p className="flex justify-center gap-6 font-bold underline">
          <Link href="/">Beranda</Link>
          <a href="/en" lang="en">Home</a>
        </p>
      </body>
    </html>
  );
}
