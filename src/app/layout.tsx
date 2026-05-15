import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MaatruAI — AI-Powered Maternal & Child Healthcare",
  description:
    "Smart maternal and child healthcare support for rural communities. AI-powered pregnancy tracking, vaccination management, child growth monitoring, and emergency healthcare assistance.",
  keywords: [
    "maternal healthcare",
    "child healthcare",
    "AI healthcare",
    "rural India",
    "pregnancy tracker",
    "vaccination",
    "MaatruAI",
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased" style={{ fontFamily: "'Inter', 'Outfit', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
