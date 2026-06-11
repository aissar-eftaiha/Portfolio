import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aysar Eftaiha | Full Stack Developer",
  description:
    "Full Stack Developer specializing in .NET Core and MERN Stack. Building scalable APIs and modern web applications.",
  keywords: [
    "Full Stack Developer",
    ".NET Core",
    "MERN Stack",
    "React",
    "Node.js",
    "C#",
    "Aysar Eftaiha",
    "Jordan Developer",
  ],
  authors: [{ name: "Aysar Eftaiha" }],
  openGraph: {
    title: "Aysar Eftaiha | Full Stack Developer",
    description:
      "Full Stack Developer specializing in .NET Core and MERN Stack.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aysar Eftaiha | Full Stack Developer",
    description:
      "Full Stack Developer specializing in .NET Core and MERN Stack.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
