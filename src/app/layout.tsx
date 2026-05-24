import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoonToast | Public-domain children's stories, animated",
  description:
    "MoonToast by StoryBloom Studios turns beloved public-domain children's stories into cinematic animated shorts and lets visitors vote on the next adaptation.",
  openGraph: {
    title: "MoonToast | Public-domain children's stories, animated",
    description:
      "From public-domain page to cinematic short. Vote on the next MoonToast adaptation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
