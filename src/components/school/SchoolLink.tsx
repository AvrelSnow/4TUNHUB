"use client";

import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import { onSchool, rawSchool } from "@/lib/school/key";

/** The way into the machine school: "Continue" once something is saved there. */
export function SchoolLink({ href, start, cont }: { href: string; start: string; cont: string }) {
  const begun = useSyncExternalStore(onSchool, () => rawSchool() !== null, () => false);
  return (
    <Button as="a" href={href} size="lg" className="mt-8 max-sm:w-full">
      {begun ? cont : start}
    </Button>
  );
}
