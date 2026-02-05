import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "DeepGuard AI - Detect AI-Generated & Deepfake Media",
  description: "Advanced forensic analysis platform for detecting AI-generated and deepfake media. Probabilistic detection powered by multi-layer neural analysis.",
  keywords: ["deepfake detection", "AI detection", "forensic analysis", "fake image detection", "synthetic media"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-background text-white">
        <ThemeProvider>
          <Navbar />
          <main className="pt-16">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
