import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const sourceSerif4 = Source_Serif_4({
  variable: "--font-source-serif-4",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yashil Tashabbus",
  description: "Yashil Tashabbus Oʻzbekistondagi barqaror tashabbuslar va yashil loyihalarni targʻib qiladi.",
  applicationName: "Yashil Tashabbus",
  metadataBase: new URL("https://yashiltashabbus.uz"),
  keywords: [
    "Yashil Tashabbus",
    "sustainability",
    "green projects",
    "Uzbekistan",
    "environment",
    "community",
  ],
  authors: [{ name: "Yashil Tashabbus Team" }],
  openGraph: {
    title: "Yashil Tashabbus",
    description: "Yashil Tashabbus Oʻzbekistondagi barqaror tashabbuslar va yashil loyihalarni targʻib qiladi.",
    url: new URL("https://yashiltashabbus.uz"),
    siteName: "Yashil Tashabbus",
    locale: "uz_UZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yashil Tashabbus",
    description: "Yashil Tashabbus Oʻzbekistondagi barqaror tashabbuslar va yashil loyihalarni targʻib qiladi.",
    site: "@yashiltashabbus",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className={inter.variable}>
      <body className={`${sourceSerif4.variable} antialiased`}>{children}</body>
    </html>
  );
}
