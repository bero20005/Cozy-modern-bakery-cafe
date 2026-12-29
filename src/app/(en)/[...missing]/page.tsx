import { notFound } from "next/navigation";

/** Sends unknown addresses to not-found.tsx, inside the normal page frame. */
export default function MissingPage() {
  notFound();
}
