import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "./context/ThemeProvider";

export const metadata: Metadata = {
  title: "Todo App",
  description: "A simple and efficient todo app to manage your daily tasks",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-brand-bg text-brand-text">
        <ThemeProvider>
          <main className="">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
