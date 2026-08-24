import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Genesis 2.0 | IIT Dharwad Freshers' Party",
  description:
    "Walk the journey from school days through JEE to IIT Dharwad — and arrive at Genesis 2.0, the freshers' party you earned.",
  keywords: [
    "Genesis 2.0",
    "IIT Dharwad",
    "Freshers Party",
    "JEE",
    "College Life",
  ],
  openGraph: {
    title: "Genesis 2.0 | IIT Dharwad Freshers' Party",
    description:
      "The journey was the exam. This is the celebration.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&family=Orbitron:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
