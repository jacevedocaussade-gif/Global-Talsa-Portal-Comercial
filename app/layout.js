import "./globals.css";

export const metadata = { title: "Portal Comercial · Global Talsa", icons: { icon: "/logo.svg" } };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
