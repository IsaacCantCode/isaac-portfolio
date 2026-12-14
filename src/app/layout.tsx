import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Isaac Joaquim | Web & Mobile Developer",
  description:
    "Developer portfolio of Isaac Joaquim. Full-stack web and cross-platform mobile development. Available for a curricular internship starting February 2027.",
  authors: [{ name: "Isaac Joaquim" }],
  openGraph: {
    title: "Isaac Joaquim | Web & Mobile Developer",
    description: "Building reliable web and mobile products.",
    type: "website",
    locale: "en_PT"
  }
};

// Runs before first paint: applies the saved/system theme (no flash) and
// flags that JS is available so scroll-reveal states are only hidden when they can be revealed.
const bootScript = `(function(){var d=document.documentElement;d.classList.add("js");try{var s=localStorage.getItem("portfolio-theme");var t=s==="dark"||s==="light"?s:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");d.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
