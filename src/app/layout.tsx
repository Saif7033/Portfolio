import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saif Alam — AI & Data Science Engineer",
  description:
    "Portfolio of Saif Alam: Applied Machine Learning, Conversational LangGraph AI Agents, NLP Sentiment Pipelines, and Production Systems.",
  keywords: [
    "Saif Alam",
    "Data Science",
    "Machine Learning",
    "LangChain",
    "LangGraph",
    "Python",
    "Scikit-learn",
    "AWS",
    "ML Engineering",
  ],
  authors: [{ name: "Saif Alam" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${plusJakartaSans.variable}`}
    >
      <body className="antialiased min-h-screen bg-[#080C14] text-[#F8FAFC]">
        {children}
      </body>
    </html>
  );
}
