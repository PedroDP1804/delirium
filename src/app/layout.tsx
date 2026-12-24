import "~/styles/globals.css";

import { type Metadata } from "next";
import { Geist, Lato, Marck_Script } from "next/font/google";

import { TRPCReactProvider } from "~/trpc/react";
import { TooltipProvider } from "../components/ui/tooltip";

export const metadata: Metadata = {
  title: "Delirium",
  description: "Meu projeto pessoal",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-jujutsu",
  weight: "400"
});

const marck_script = Marck_Script({
  subsets: ["latin"],
  variable: "--font-jujutsu-titulo",
  weight: "400",
})

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${lato.variable} ${marck_script.variable}`}>
      <body className="h-full">
        <TRPCReactProvider>
          <TooltipProvider>
            {children}
          </TooltipProvider>
        </TRPCReactProvider>
      </body>
    </html>
  );
}
