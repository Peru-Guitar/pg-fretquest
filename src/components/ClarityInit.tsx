"use client";

import { useEffect } from "react";
import Clarity from "@microsoft/clarity";

/** Starts Microsoft Clarity once, in production only. */
export function ClarityInit({ projectId }: { projectId: string }) {
  useEffect(() => {
    if (process.env.NODE_ENV === "production") Clarity.init(projectId);
  }, [projectId]);
  return null;
}
