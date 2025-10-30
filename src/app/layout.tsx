
import "./globals.css";
import React from "react";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Web Design Inspo",
  description: "Discover amazing web design projects, dashboards, and UI inspirations",
};

interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen">
        {/* Navbar visible on all pages */}
        <Navbar />

        {/* Main content */}
        <main className="pt-4">
          {children}
        </main>
      </body>
    </html>
  );
}
