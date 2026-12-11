import { notFound } from "next/navigation";

// Any unmatched path under a locale lands on the branded, localized
// not-found page instead of the framework default 404.
export default function CatchAllPage() {
  notFound();
}
