import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Fit By Mich | Personal Training & Online Coaching",
  description:
    "Helping you build strength from the inside out—physically, mentally, and confidently. Personal training, online coaching, and group classes in Muskoka & Georgian Bay.",
  keywords: "personal trainer, online coaching, Muskoka, Georgian Bay, fitness, strength training, group classes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
