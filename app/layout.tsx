import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thought Pudding | Thoughtful mental health care",
  description:
    "Talk to a psychologist for free and find the right therapist for your needs. Online therapy across India.",
  openGraph: {
    title: "Thought Pudding | Thoughtful mental health care",
    description: "Talk to a psychologist for free. Get matched to the right therapist.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full bg-cream text-plum"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
