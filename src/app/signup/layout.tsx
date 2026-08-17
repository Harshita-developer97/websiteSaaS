"use client";

import { useEffect } from "react";
import { useLayoutContext } from "@/components/providers/layout-provider";

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setHideNavFooter } = useLayoutContext();

  useEffect(() => {
    setHideNavFooter(true);
    return () => setHideNavFooter(false);
  }, [setHideNavFooter]);

  return <>{children}</>;
}
