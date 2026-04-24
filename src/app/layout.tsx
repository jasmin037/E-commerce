import type { Metadata } from "next";
import { Exo } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar/Navbar";
import { Toaster } from "../components/ui/sonner";
import Footer from "../components/Footer/Footer";
import { SessionProvider } from "next-auth/react";
import MySession from "../components/MySession/MySession";

const exo = Exo({
  subsets: ["latin"],
  variable: "--font-exo",
});

export const metadata: Metadata = {
  title: "Fresh Cart",
  description: "",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${exo.className} antialiased`}>
        <MySession>
          <Navbar />
          <Toaster />
          {children}
          <Footer />
        </MySession>
      </body>
    </html>
  );
}
