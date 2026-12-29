import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { School } from "@/components/school/School";
import { PATH_ROOT } from "@/lib/engineering-thinking";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { PRACTICE_ROOT } from "@/lib/practice/data";
import { FR } from "@/lib/school/fr";
import { STAGES } from "@/lib/school/lessons";
import { ACADEMY_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import "./school.css";
import { asset } from "@/lib/assets";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = (await getDictionary(locale)).academy.school;
  const share = { title: `${t.metaTitle} · ${SITE_NAME}`, description: t.metaDescription };
  const path = `/${locale}/academy/learn`;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical: path },
    openGraph: { ...share, type: "website", siteName: SITE_NAME, url: `${SITE_URL}${path}`, images: [ACADEMY_OG_IMAGE] },
    twitter: { card: "summary_large_image", ...share, images: [ACADEMY_OG_IMAGE] },
  };
}

/**
 * The machine school. The server sends its first screen and the list of the
 * parts, in the reader's language; the player (components/school) takes over
 * as soon as it has loaded.
 */
export default async function LearnPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = (await getDictionary(locale)).academy.school;
  const say = (s: string) => (locale === "fr" ? (FR[s] ?? s) : s);
  const to = (path: string) => localizeHref(locale, path);

  return (
    <School
      lang={locale}
      links={{
        academy: to("/academy"),
        basics: to(PATH_ROOT),
        practice: to(PRACTICE_ROOT),
        language: `/${locale === "fr" ? "en" : "fr"}/academy/learn`,
      }}
    >
      <div className="app">
        <div className="mo">
          <div className="mid">
            <div className="pic">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/images/school/m0.webp")} width={985} height={636} alt={say("A pedal-power phone charger, all in white")} fetchPriority="high" />
            </div>
            <h1>{say("Learn mechanical engineering on a machine we designed.")}</h1>
            <noscript>
              <p>{t.noscript}</p>
            </noscript>
            <h2 className="sr-only">{t.parts}</h2>
            <ol className="sr-only">
              {STAGES.map((s) => (
                <li key={s.t}>
                  {say(s.t)}. {say(s.q)}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </School>
  );
}
