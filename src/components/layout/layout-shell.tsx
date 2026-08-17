"use client";

import { LayoutProvider, useLayoutContext } from "@/components/providers/layout-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

function LayoutShellInner({ children }: { children: React.ReactNode }) {
  const { hideNavFooter } = useLayoutContext();

  return (
    <>
      {!hideNavFooter && <Navbar />}
      <main className="min-h-screen">{children}</main>
      {!hideNavFooter && <Footer />}
    </>
  );
}

export function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <LayoutProvider>
      <LayoutShellInner>{children}</LayoutShellInner>
    </LayoutProvider>
  );
}
