import type { Metadata } from "next";
import PageTransitionLoader from "@/components/PageTransitionLoader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sathish Kumar S | Full Stack Developer",

  description:
    "Sathish Kumar S is a Full Stack Developer building responsive web applications, business management systems and practical digital solutions using Next.js, React, TypeScript and Node.js.",

  keywords: [
    "Sathish Kumar",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Portfolio",
  ],

  authors: [{ name: "Sathish Kumar S" }],

  icons: {
    icon: "/images/icon.jpeg",
    shortcut: "/images/icon.webp",
    apple: "/images/icon.jpeg",
  },

  openGraph: {
    title: "Sathish Kumar S | Full Stack Developer",
    description:
      "Building thoughtful digital products and practical software solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <PageTransitionLoader />
        {children}
      </body>
    </html>
  );
}