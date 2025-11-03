import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.annehcapital.com"),
  title: {
    default: "ANNEH CAPITAL LLC | Calculated Trades. Consistent Wins.",
    template: "%s | ANNEH CAPITAL LLC",
  },
  description:
    "ANNEH CAPITAL LLC is a futures-focused investment manager combining precision, data-driven insights, and disciplined risk management to deliver consistent performance for investors.",
  keywords: [
    "ANNEH Capital",
    "futures trading",
    "investment management",
    "systematic trading",
    "risk management",
    "Delaware investment firm",
  ],
  authors: [{ name: "ANNEH CAPITAL LLC" }],
  openGraph: {
    title: "ANNEH CAPITAL LLC | Calculated Trades. Consistent Wins.",
    description:
      "Systematic futures trading strategies delivered by ANNEH CAPITAL LLC in Dover, Delaware.",
    url: "https://www.annehcapital.com",
    siteName: "ANNEH CAPITAL LLC",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ANNEH CAPITAL LLC",
    description:
      "Empowering investors through intelligent futures trading strategies and disciplined execution.",
  },
  alternates: {
    canonical: "https://www.annehcapital.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} bg-slate-950 text-slate-100 antialiased`}
      >
        <div className="relative flex min-h-screen flex-col">
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
