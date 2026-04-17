import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Puzzle Studio — Scroll-driven Creative",
  description: "Creative studio with Lenis smooth scroll and 3D puzzle parallax",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,700;1,800&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin:0, padding:0 }}>{children}</body>
    </html>
  );
}
