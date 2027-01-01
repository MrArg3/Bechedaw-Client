import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import { ToastProvider } from "@/components/ui";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Assistant from "@/components/Assistant";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
export const metadata: Metadata = {
  title: "Bechedaw.com — Community Buy & Sell Marketplace",
  description: "Buy and sell pre-loved products with verified sellers, moderated listings and secure payments in Bangladesh.",
  icons: {
    icon: [{ url: "/favicon.png?v=2", type: "image/png", sizes: "1024x1024" }],
    apple: [{ url: "/favicon.png?v=2", type: "image/png", sizes: "1024x1024" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
    <body className="min-h-full flex flex-col">
      <AuthProvider><ToastProvider>
        <Navbar /><main className="flex-1">{children}</main><Footer /><Assistant />
      </ToastProvider></AuthProvider>
    </body></html>;
}
