import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "San Valentín",
  description: "¿Serías mi San Valentín otra vez?",
  icons: {
    icon: "/valentine-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
