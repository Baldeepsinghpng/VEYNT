import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORMAS Studio | AI-Powered Design & Technology Workspace",
  description:
    "An editorial, AI-powered design and technology workspace for managing design projects, generating structured UI concepts, and orchestrating design systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-warm-50 text-charcoal-900 font-sans antialiased selection:bg-brand-orange-soft selection:text-brand-orange">
        {children}
      </body>
    </html>
  );
}

