import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SnapOG — Beautiful OG Images. Zero Design Work.",
  description:
    "Generate stunning social media preview images with a single URL. No design skills needed. Free tier available.",
  openGraph: {
    title: "SnapOG — Beautiful OG Images. Zero Design Work.",
    description: "Generate stunning social media preview images with a single URL.",
    type: "website",
    images: [{
      url: "https://snapog-one.vercel.app/api/og?title=SnapOG&subtitle=Beautiful+OG+Images.+Zero+Design+Work.&template=product&accent=6366f1&fontSize=xl",
      width: 1200,
      height: 630,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SnapOG — Beautiful OG Images. Zero Design Work.",
    description: "Generate stunning social media preview images with a single URL.",
    images: ["https://snapog-one.vercel.app/api/og?title=SnapOG&subtitle=Beautiful+OG+Images.+Zero+Design+Work.&template=product&accent=6366f1&fontSize=xl"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
