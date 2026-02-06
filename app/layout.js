import "bootstrap/dist/css/bootstrap.min.css";
import "./scss/globals.scss";
import "./globals-custom.css";
import { Open_Sans, Archivo_Black } from "next/font/google";
import ScrollToTop from "./components/common/ScrollToTop/ScrollToTop";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-open-sans",
  display: "swap",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});

export const metadata = {
  title: "Welcome to the Showroom Tool | Kelley Blue Book",
  description:
    "Welcome to Kelley Blue Book's Showroom Tool to help bring buyers and sellers together around the Price Advisor",
  icons: {
    icon: [
      // Pat - fix favicon path
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} ${archivoBlack.variable}`}
        suppressHydrationWarning
      >
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
