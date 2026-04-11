import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Seva - 💍",
  description: "Seva 💍",
  openGraph: {
    title: "Seva 💍",
    description: "Seva 💍",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-pink-50 to-purple-50">
        {children}
      </body>
    </html>
  );
}
