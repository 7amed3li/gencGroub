"use client";

import { useEffect } from "react";

// The 404 route hydrates from the Next error shell, which drops the
// server-rendered <title> on the client. Set it again after mount so
// the browser tab shows the localized title, not the URL.
export function NotFoundTitle({ title }: { title: string }) {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return null;
}
