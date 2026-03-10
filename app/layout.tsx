import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Do users get it? | Affordable UX Research Tools",
  description:
    "Affordable UX research tools for teams of any size. Pay-as-you-go. 5-second tests, card sorts, first-click tests, and heuristic reviews.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
