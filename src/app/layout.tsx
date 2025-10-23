import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar04Page from "@/components/navbar-04/navbar-04";
import Footer from "@/components/layout/footer";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HRMS+ | Modern HR Management",
  description: "Smart HR solutions for small to mid-sized businesses.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Navbar04Page />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}