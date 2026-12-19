import "./globals.css";
import RegisterSW from "./RegisterSW";

export const metadata = {
  title: "Portal Comercial · Global Talsa",
  applicationName: "Talsa Comercial",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/brand-mark.png", apple: "/icons/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "Talsa Comercial", statusBarStyle: "black-translucent" },
};

export const viewport = { themeColor: "#161213", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
        <RegisterSW />
      </body>
    </html>
  );
}
