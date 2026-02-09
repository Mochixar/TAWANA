import { Orbitron } from "next/font/google";
import { AvatarProvider } from "@/context/AvatarContext";
import "./globals.css";

const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata = {
  title: "TAWANA | Bionic Sensation",
  description: "The Omnipotent Cyberpunk Avatar",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${orbitron.variable} antialiased bg-black text-white h-screen w-screen overflow-hidden`}>
        <div className="scanlines" />
        <AvatarProvider>
          {children}
        </AvatarProvider>
      </body>
    </html>
  );
}
