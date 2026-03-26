import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Bazaar — The AI Agent Marketplace",
  description: "Build, own, and monetize autonomous AI agents on the 0G Network. The home of the decentralized AI economy.",
  keywords: ["AI agents", "0G Network", "decentralized", "marketplace", "autonomous AI", "iNFT", "Web3"],
  openGraph: {
    title: "Bazaar — The AI Agent Marketplace",
    description: "The home of the decentralized AI economy on 0G Network",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className="antialiased selection:bg-[#8B5CF6]/30 transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
