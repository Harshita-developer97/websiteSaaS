"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface LayoutContextType {
  hideNavFooter: boolean;
  setHideNavFooter: (value: boolean) => void;
}

const LayoutContext = createContext<LayoutContextType>({
  hideNavFooter: false,
  setHideNavFooter: () => {},
});

export function useLayoutContext() {
  return useContext(LayoutContext);
}

export function LayoutProvider({ children }: { children: ReactNode }) {
  const [hideNavFooter, setHideNavFooter] = useState(false);

  return (
    <LayoutContext.Provider value={{ hideNavFooter, setHideNavFooter }}>
      {children}
    </LayoutContext.Provider>
  );
}
