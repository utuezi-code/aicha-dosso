"use client";

import { useEffect } from "react";

/** Active le service worker : la carte s'ouvre même sans réseau une fois installée */
export default function RegisterSW() {
  useEffect(() => {
    if (!("serviceWorker" in navigator) || process.env.NODE_ENV !== "production") return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);
  return null;
}
