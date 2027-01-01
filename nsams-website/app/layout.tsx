import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NSAMS | Smart Auto-Rickshaw Management System",
  description: "A proposed digital platform for safer and more organized auto-rickshaw transport in Bangladesh."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="bn"><body>{children}</body></html>;
}