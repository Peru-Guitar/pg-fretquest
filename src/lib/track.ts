import Clarity from "@microsoft/clarity";
import { sendGAEvent } from "@next/third-parties/google";

type Params = Record<string, string | number | boolean>;

/**
 * Sends one event to Google Analytics (to count it) and to Microsoft Clarity (to filter recordings by it).
 * Both only load in production (see `Analytics`), so locally this does nothing.
 * Analytics must never break the app, so any error is swallowed.
 */
export const track = (name: string, params: Params = {}) => {
  if (typeof window === "undefined" || process.env.NODE_ENV !== "production") return;
  try { sendGAEvent("event", name, params); } catch { /* ignore */ }
  try { Clarity.event(name); } catch { /* ignore */ }
};
