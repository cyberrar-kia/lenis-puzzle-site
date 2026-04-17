import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Creative Studio — Puzzle",
  description: "A creative one-pager with Lenis smooth scrolling and parallax effects",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Clash+Display:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin:0, padding:0, background:"#F2EDE6", overflowX:"hidden" }}>{children}</body>
    </html>
  );
}
