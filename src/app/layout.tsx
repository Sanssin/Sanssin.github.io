import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import BackToTop from "@/components/BackToTop";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Nur Ihsanudin | Portfolio",
  description: "Electronics & Nuclear Instrumentation student. Tinkers with sensors, code, and ML models.",
  openGraph: {
    title: "Nur Ihsanudin | Portfolio",
    description: "Electronics & Nuclear Instrumentation student. Tinkers with sensors, code, and ML models.",
    url: "https://sanssin.github.io",
    siteName: "Nur Ihsanudin Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nur Ihsanudin | Portfolio",
    description: "Electronics & Nuclear Instrumentation student. Tinkers with sensors, code, and ML models.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 antialiased transition-colors duration-300`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <CustomCursor />
          <Navbar />
          <div className="fixed inset-0 z-[-1] pointer-events-none bg-[linear-gradient(to_right,#8080801a_1px,transparent_1px),linear-gradient(to_bottom,#8080801a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
