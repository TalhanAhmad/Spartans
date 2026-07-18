import type { Metadata } from "next";
import "./globals.css";
import "./font-vars.css";
import "./interactions.css";
import "./traits.css";

export const metadata: Metadata = {
  title: "Spartan MMA Academy | Train Like a Champion",
  description: "Elite MMA, boxing, Muay Thai, BJJ and youth combat training. Book your free trial at Spartan MMA Academy.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
