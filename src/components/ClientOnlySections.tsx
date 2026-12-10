"use client";

/**
 * ClientOnlySections — wraps components that must be client-only (ssr: false).
 *
 * `ssr: false` is not allowed in Server Components (Next.js 13+), so the
 * dynamic() call for PhojaaA1Chat (AI widget) lives here inside a Client
 * Component boundary instead.
 */
import dynamic from "next/dynamic";

const PhojaaA1Chat = dynamic(
  () => import("@/components/PhojaaA1Chat").then((m) => ({ default: m.PhojaaA1Chat })),
  { ssr: false }
);


export function ClientOnlySections() {
  return (
    <>
      <PhojaaA1Chat />
    </>
  );
}
