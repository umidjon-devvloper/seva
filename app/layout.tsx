import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Seva - Café & Bakery",
  description: "Premium café and bakery in Tashkent. Order now!",
  openGraph: {
    title: "Seva - Café & Bakery",
    description: "Premium café and bakery in Tashkent",
    images: [
      {
        url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200",
      },
    ],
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
