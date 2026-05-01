"use client"; // Pura layout ab Client Component ban jayega bootstrap JS ke liye

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Note: "use client" wali file mein metadata export nahi ho sakta. 
// Agar title change karna hai, toh 'dochelp' ke andar head.js use karni hogi ya client side par document.title.

export default function RootLayout({ children }) {
  useEffect(() => {
    // Yeh Bootstrap ki JavaScript files ko load karega (Dropdowns, Modals ke liye)
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}