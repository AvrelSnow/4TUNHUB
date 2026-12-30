/** The message on arrival (src/lib/consent.ts): what counts as a yes, and what a form needs. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { agreed, AGREED_FIELD, CONSENT_DENIED, CONSENT_VERSION, isCurrentRecord, recordFrom } from "../src/lib/consent.ts";
import en from "../src/lib/i18n/dictionaries/en.ts";
import fr from "../src/lib/i18n/dictionaries/fr.ts";

const form = (value) => {
  const data = new FormData();
  if (value !== undefined) data.set(AGREED_FIELD, value);
  return data;
};

test("a form counts as agreed only with today's version of the message", () => {
  assert.equal(agreed(form(String(CONSENT_VERSION))), true);
  for (const no of [undefined, "", "1", "true", "on", `${CONSENT_VERSION}.0`]) assert.equal(agreed(form(no)), false, String(no));
});

test("an answer to the older question is asked again, and nothing is allowed by default", () => {
  assert.equal(isCurrentRecord({ v: 1, at: "2026-12-01T00:00:00.000Z", analytics: true, embeds: true }), false);
  assert.equal(isCurrentRecord(recordFrom(CONSENT_DENIED)), true);
  assert.deepEqual(Object.values(CONSENT_DENIED), [false, false, false]);
});

test("both form actions check the agreement before they use anything", () => {
  for (const file of ["contact-action", "waitlist-action"]) {
    const code = readFileSync(`src/lib/${file}.ts`, "utf8");
    const check = code.indexOf("if (!agreed(formData))");
    assert.ok(check > 0 && check < code.indexOf("await rateLimited(") && check < code.indexOf("await sendMail("), file);
  }
});

test("the message names the same companies as the privacy page, in both languages", () => {
  for (const d of [en, fr]) {
    const [message, page] = [JSON.stringify(d.consent), JSON.stringify(d.privacy)];
    for (const who of ["Resend", "Google", "Netlify", "18"]) assert.ok(message.includes(who) && page.includes(who), who);
    assert.equal(d.consent.points.length, 5);
  }
});

test("the message calls the machine packs study packs, and the terms say the same", () => {
  for (const [d, words] of [[en, /study packs/i], [fr, /packs d'étude/i]]) {
    assert.match(d.consent.packs, words);
    assert.ok(d.terms.sections.some((s) => words.test(s.title)));
  }
});
