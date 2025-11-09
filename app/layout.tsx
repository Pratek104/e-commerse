import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Providers from "@/components/Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HamroPasal - Your Online Shopping Destination",
  description: "Shop the best products at great prices",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <Navbar />
          <main className="min-h-screen bg-white">
            {children}
          </main>
          <footer className="bg-black text-white py-12 border-t border-gray-800">
            <div className="container mx-auto px-4 text-center">
              <p className="text-gray-400 text-sm">&copy; 2024 HamroPasal. All rights reserved.</p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
