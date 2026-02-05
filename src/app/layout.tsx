import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
  title: "Poco X6 Pro | Power Redefined",
  description: "Flagship performance engineered for the next generation. Experience the Poco X6 Pro.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={cn(
          inter.className,
          orbitron.variable,
          "bg-brand-charcoal text-white antialiased overflow-x-hidden selection:bg-brand-blue selection:text-white"
        )}
      >
        {children}
      </body>
    </html>
  );
}
