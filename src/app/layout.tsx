import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SARA OS – Legacy Edition",
  description:
    "A premium interactive AI experience built exclusively for Sara Laaradj — celebrating 24 years of life and a Master's degree achievement.",
  keywords: ["Sara OS", "Birthday", "Graduation", "AI", "Futuristic"],
  authors: [{ name: "Ilyes Mohammed" }],
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "SARA OS – Legacy Edition",
    description: "An AI system built exclusively for Sara Laaradj",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
