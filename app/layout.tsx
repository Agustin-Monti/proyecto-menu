import type { Metadata } from "next";
import { ThemeProvider } from "@/lib/theme-context";
import { NotificationProvider } from "@/lib/notification-context";
import { NotificationContainer } from "@/components/NotificationContainer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Panchonetti - Menú Digital",
  description: "Menú digital para restaurante Panchonetti",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <ThemeProvider>
          <NotificationProvider>
            <NotificationContainer />
            {children}
          </NotificationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}