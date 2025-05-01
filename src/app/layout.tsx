import type { Metadata } from "next";
import "./globals.css";
import { Providers } from './providers'
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Blood Donation App",
  description: "A smart platform to connect donors and recipients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-sans antialiased`}
      >
         <Providers>{children}</Providers>
      </body>
    </html>
  );
}
