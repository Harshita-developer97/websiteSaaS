import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getServerSession } from "next-auth";
import "./globals.css";
import { Toaster } from "sonner";
import { LayoutShell } from "@/components/layout/layout-shell";
import { SessionProvider } from "@/components/providers/session-provider";
import { authOptions } from "@/lib/auth";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Nexora — Work Smarter. Grow Faster.",
    template: "%s | Nexora",
  },
  description: "Nexora is a modern SaaS platform that helps businesses manage workflows, customers, teams and business operations from one centralized platform.",
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Nexora — Work Smarter. Grow Faster.",
    description: "The all-in-one platform for modern businesses to manage workflows, customers, teams and operations.",
    siteName: "Nexora",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexora — Work Smarter. Grow Faster.",
    description: "The all-in-one platform for modern businesses to manage workflows, customers, teams and operations.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        <SessionProvider session={session}>
          <LayoutShell>{children}</LayoutShell>
          <Toaster />
        </SessionProvider>
      </body>
    </html>
  );
}
