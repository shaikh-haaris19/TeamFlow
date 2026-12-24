import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";

import { ClerkProvider } from "@clerk/nextjs";

import { Toaster } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: "TeamFlow",
  description: "A project management tool",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", geist.variable)}
    >
      <ClerkProvider>
        <body className="min-h-full flex flex-col">
          {children}
          <Toaster />
        </body>
      </ClerkProvider>
    </html>
  );
}
