import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

/**
 * Metadata for the ball delivery control system.
 * Used by Next.js for SEO and document `<head>` generation.
 */
export const metadata: Metadata = {
  title: "Control de entrega de balón | MAJA Sportswear",
  description: "Sistema de control para entregas excepcionales de balones a clientes ecommerce",
};

/**
 * Root layout component that wraps every page in the application.
 * Sets the document language to Spanish, loads the Inter font,
 * and renders the shared `<Toaster>` for toast notifications.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-[#FCFCFC] text-[#000000] antialiased">
        {children}
        <Toaster
          position="bottom-center"
          richColors
          toastOptions={{
            style: {
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: "14px",
            },
          }}
        />
      </body>
    </html>
  );
}
