import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "After Series — After the class, beyond the series.", description: "A small, open-ended research community for ideas after class.", icons: { icon: "/as.png", shortcut: "/as.png", apple: "/as.png" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body><header className="site-header page-shell"><Link className="wordmark" href="/"><img src="/as.png" alt="" /> <span>After Series</span></Link><nav aria-label="Primary navigation"><Link href="/">Home</Link><Link href="/ideas">Ideas</Link><Link href="/meetings">Meetings</Link></nav></header>{children}<footer className="site-footer page-shell"><span>After Series</span><span>After the class, beyond the series.</span></footer></body></html>;
}
