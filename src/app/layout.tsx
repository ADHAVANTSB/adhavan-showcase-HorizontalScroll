import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adhavan T S B — Full Stack Developer",
  description:
    "Adhavan T S B is a Full Stack Developer working across .NET, Angular, Azure and data engineering. Based in Chennai, India.",
  keywords: [
    "Adhavan T S B",
    "Full Stack Developer",
    "Angular",
    ".NET",
    "Azure",
    "Data Engineering",
    "Chennai",
  ],
  authors: [{ name: "Adhavan T S B", url: "https://github.com/ADHAVANTSB" }],
  openGraph: {
    title: "Adhavan T S B — Full Stack Developer",
    description:
      "Full Stack Developer working across .NET, Angular, Azure and data engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
