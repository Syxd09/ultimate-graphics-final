import { createContext, createElement, useContext, type ReactNode } from "react";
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
  return createElement(CmsContext.Provider, { value: value ?? defaultCms }, children);
}

export function useCmsData(): CmsData {
  return useContext(CmsContext);
}
