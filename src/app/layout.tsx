import type { Metadata, Viewport } from "next";
import { Grandstander, Nunito } from "next/font/google";
import "./globals.css";

const display = Grandstander({ subsets: ["latin"], variable: "--font-grandstander" });
const body = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: { default: "The Little Game Room", template: "%s · The Little Game Room" },
  description: "A cosy corner of two-player games for one shared screen. Pick a game, grab a seat, and let the fun begin.",
};

export const viewport: Viewport = { themeColor: "#fbf4e6" };

// Runs before the first paint so evening mode never flashes white. The key matches STORAGE_KEY in lib/room.ts.
const themeScript = `try{if(JSON.parse(localStorage.getItem("little-game-room")).dark)document.documentElement.dataset.theme="dark"}catch{}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
