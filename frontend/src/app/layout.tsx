"use client";

import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CommandPalette from "@/components/shared/CommandPalette";

import { WorkspaceProvider } from "@/core/controllers/WorkspaceController";
import { DemoProvider } from "@/core/demo/DemoProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        <DemoProvider>
          <WorkspaceProvider initialLayers={['issues']}>
            {children}
            <CommandPalette />
          </WorkspaceProvider>
        </DemoProvider>
      </body>
    </html>
  );
}
