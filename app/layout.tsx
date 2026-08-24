import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Tuanna'yı Ne Kadar Tanıyorsun? 💖",
  description: "Tuanna ile arkadaşlığını test edeceğin eğlenceli ve interaktif 10 soruluk quiz yarışması!",
  openGraph: {
    title: "Tuanna'yı Ne Kadar Tanıyorsun? 💖",
    description: "Tuanna ile olan arkadaşlık skorunu öğren!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${plusJakartaSans.variable} h-full dark`}>
      <body className="min-h-screen flex flex-col font-sans selection:bg-pink-500 selection:text-white relative overflow-x-hidden antialiased">
        {/* Background ambient lighting blur spheres */}
        <div className="fixed top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-600/15 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-glow" />
        <div className="fixed bottom-10 right-10 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />
        
        <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 max-w-5xl mx-auto w-full">
          {children}
        </main>

        <footer className="py-4 text-center text-xs text-gray-500 border-t border-white/5">
          <p>© {new Date().getFullYear()} Tuanna Quiz • Sevgiyle Hazırlandı ✨</p>
        </footer>
      </body>
    </html>
  );
}
