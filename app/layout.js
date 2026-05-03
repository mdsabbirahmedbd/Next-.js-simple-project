import {Urbanist} from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500','600','700'], 
  variable: '--font-urbanist',
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${urbanist.className}`}
    >
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
