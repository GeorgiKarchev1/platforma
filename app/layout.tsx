import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KarchX Content OS — The AI Content System for Small Businesses",
    template: "%s · KarchX",
  },
  description:
    "Know what to post, create it faster, and stay consistent — without a content team. KarchX turns your business knowledge into ready-to-post content across every platform.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  ),
  openGraph: {
    title: "KarchX Content OS",
    description:
      "The AI content operating system for small businesses. Know what to post, create it faster, stay consistent.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#7C5CFF",
          colorBackground: "#0F1116",
          colorText: "#F5F6F8",
          colorInputBackground: "#161922",
          colorInputText: "#F5F6F8",
          borderRadius: "0.875rem",
        },
      }}
    >
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <body className="min-h-screen bg-background text-foreground">
          {children}
          <Toaster
            theme="dark"
            position="bottom-right"
            toastOptions={{
              style: {
                background: "rgb(15 17 22)",
                border: "1px solid rgb(42 47 63)",
                color: "rgb(245 246 248)",
              },
            }}
          />
        </body>
      </html>
    </ClerkProvider>
  );
}
