import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Very Small Bear | StoryBloom Studios",
  description:
    "Meet a very small bear, a very large umbrella, and StoryBloom Studios' first original animated-short demo.",
  openGraph: {
    title: "A Very Small Bear with a Very Large Umbrella",
    description:
      "A tiny bear, an enormous umbrella, and the question waiting inside every gust of wind.",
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
