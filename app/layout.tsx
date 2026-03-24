import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DartAway 🎯",
  description:
    "Lance une fléchette sur la carte du monde et découvre ta prochaine destination de vacances !",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body
        className={inter.className}
        style={{ backgroundColor: "#0f0f1a", minHeight: "100vh" }}
      >
        {children}
      </body>
    </html>
  );
}
