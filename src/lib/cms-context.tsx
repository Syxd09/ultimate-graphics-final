import { createContext, useContext, type ReactNode } from "react";
import { createDefaultCmsData, type CmsData } from "@/data/cms-types";

const defaultCms = createDefaultCmsData();
const CmsContext = createContext<CmsData>(defaultCms);

export function CmsProvider({
  value,
  children,
}: {
  value?: CmsData | undefined;
  children: ReactNode;
}) {
  return <CmsContext.Provider value={value ?? defaultCms}>{children}</CmsContext.Provider>;
}

export function useCmsData(): CmsData {
  return useContext(CmsContext);
}
