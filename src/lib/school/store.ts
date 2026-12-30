"use client";

import { rawSchool, writeSchool } from "./key";
import { readSchool, stamp, type School } from "./record";

/**
 * The machine school's record, on this device only. Listed in the privacy
 * note's storage table under the same key; keep the two in step.
 */
export function readSaved(): School {
  try {
    return readSchool(JSON.parse(rawSchool() ?? "{}"));
  } catch {
    return readSchool({});
  }
}

export const saveSchool = (next: School) =>
  writeSchool(JSON.stringify(stamp(readSaved(), next, new Date().toISOString())));
export const forgetSchool = () => writeSchool(null);
