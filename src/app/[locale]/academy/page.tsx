import type { Metadata } from "next";
import { Link } from "@/components/ui/Link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Keep } from "@/components/ui/Keep";
import { Length } from "@/components/ui/Length";
import { Media } from "@/components/ui/Media";
import { Motor } from "@/components/academy/Motor";
import { AskBoard } from "@/components/practice/AskBoard";
import { GLYPH, TOPIC } from "@/components/trail/icons";
import { SchoolLink } from "@/components/school/SchoolLink";
import { SessionCard } from "@/components/SessionCard";
import { UntilJoined } from "@/components/UntilJoined";
import { cn } from "@/lib/cn";
import { fmt } from "@/lib/fmt";
import { talks, TALKS_ARCHIVE_URL, type Talk } from "@/lib/talks";
import { LIBRARY_PATH, episodes, series } from "@/lib/lsdyna";
import { PATH_ROOT, lessonIds, pathIn } from "@/lib/engineering-thinking";
import { firstQuestion, pathPages } from "@/lib/path-pages";
import { KEYS, LESSONS, STAGES } from "@/lib/school/lessons";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routing";
import { ACADEMY_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import "./academy.css";
import { asset } from "@/lib/assets";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  // A page-level openGraph replaces the layout's rather than merging, so it
  // carries everything a share needs: without it the Academy was shared
  // under the home page's title and address.
  // The title template does not reach openGraph, so the share title carries
  // the name itself.
  const share = { title: `${dict.routes.academy} · ${SITE_NAME}`, description: dict.academy.subtitle };
  return {
    title: dict.routes.academy,
    description: dict.academy.subtitle,
    alternates: { canonical: `/${locale}/academy` },
    openGraph: { ...share, type: "website", siteName: SITE_NAME, url: `${SITE_URL}/${locale}/academy`, images: [ACADEMY_OG_IMAGE] },
    twitter: { card: "summary_large_image", ...share, images: [ACADEMY_OG_IMAGE] },
  };
}

/** Lessons with a recording, the beginner's one first. */
const sessions = talks.filter((talk) => talk.lesson && talk.recording).reverse();

/** "8 April 2026" as the reader's language writes it. */
const dated = (talk: Talk, locale: Locale): Talk =>
  locale === "fr" && talk.date && /^\d/.test(talk.date)
    ? { ...talk, date: new Date(`${talk.date} UTC`).toLocaleDateString("fr-FR", { dateStyle: "long", timeZone: "UTC" }) }
    : talk;

/** The size of the school's pictures of the machine. */
const MACHINE = { w: 985, h: 636 };

const TITLE = "text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-none";
const UNDERLINE = "decoration-brand-500 decoration-2 underline-offset-4 group-hover:underline";

function Part({
  id,
  title,
  lead,
  soft = false,
  children,
}: {
  id: string;
  title: string;
  lead: string;
  soft?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-16 py-16 sm:py-24", soft && "bg-surface")}>
      <Container>
        <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-[1.15fr_0.85fr]">
          <h2 className={TITLE}>
            <Keep>{title}</Keep>
          </h2>
          <p className="max-w-xl text-lead text-muted">
            <Keep>{lead}</Keep>
          </p>
        </div>
        {children}
      </Container>
    </section>
  );
}

/**
 * The question first (owner, 2026-12-26, chosen from three mockups): the
 * visitor does some engineering on the first screen. Then the machine school,
 * the basics, the SOLIDWORKS sessions and the LS-DYNA videos (owner,
 * 2026-12-28: no books, free places or student offer here). Counts come from the data, never typed twice.
 */
export default async function AcademyPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.academy;
  const to = (path: string) => localizeHref(locale, path);
  const trail = `${to(PATH_ROOT)}#trail`;
  const trailWords = dict.path.trail;

  const counts = {
    school: { n: KEYS.filter((k) => !LESSONS[k].test).length, m: STAGES.length },
    lessons: { n: lessonIds.length },
    sessions: { n: sessions.length },
    "ls-dyna": { n: episodes.length },
  };
  const units = pathIn(locale).cards.filter((c) => c.kind === "card" && c.open);
  const [first, ...others] = sessions.map((talk) => dated(talk, locale));

  return (
    <>
      <section className="pt-8 pb-12 sm:pt-12 sm:pb-16">
        <Container>
          <AskBoard
            pages={pathPages(locale)}
            question={firstQuestion()}
            trailHref={trail}
            lang={locale}
            t={{ kick: t.kick, lead: t.lead, skip: t.skip, back: t.back, cont: t.cont, all: t.all }}
            board={dict.board}
            check={dict.path.check}
          >
            <Motor />
          </AskBoard>
        </Container>
      </section>

      <nav aria-label={t.jump.label} className="border-y border-border">
        <Container className="grid grid-cols-2 px-0 sm:px-0 lg:grid-cols-4 lg:px-8">
          {(["school", "lessons", "sessions", "ls-dyna"] as const).map((key, i) => (
            <a
              key={key}
              href={`#${key}`}
              className={cn(
                "group block border-border px-5 py-4 sm:px-8 lg:px-5 lg:py-5",
                i % 2 === 1 && "border-l",
                i < 2 && "max-lg:border-b",
                i === 2 && "lg:border-l",
                i === 0 && "lg:pl-0",
              )}
            >
              <span className={cn("block text-lg leading-snug font-semibold text-foreground", UNDERLINE)}>
                <Keep>{t.jump[key].title}</Keep>
              </span>
              <span className="mt-0.5 block text-sm text-muted">{fmt(t.jump[key].body, counts[key])}</span>
            </a>
          ))}
        </Container>
      </nav>

      <Part id="school" title={t.school.title} lead={t.school.lead} soft>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          <Link href={to("/academy/learn")} aria-hidden="true" tabIndex={-1} className="block rounded-3xl bg-background p-4 shadow-e2 sm:p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/school/m3.webp")} alt="" width={MACHINE.w} height={MACHINE.h} loading="lazy" decoding="async" className="h-auto w-full" />
          </Link>
          <div>
            <ol className="grid gap-6">
              {t.school.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.6rem_minmax(0,1fr)]">
                  <span aria-hidden="true" className="text-2xl leading-tight font-extrabold text-foreground">
                    {i + 1}
                  </span>
                  <span>
                    <h3 className="text-headline text-foreground">{s.title}</h3>
                    <p className="mt-1 text-muted">{s.body}</p>
                  </span>
                </li>
              ))}
            </ol>
            <SchoolLink href={to("/academy/learn")} start={t.school.cta} cont={t.school.cont} />
            <p className="mt-4 text-sm text-muted">{t.school.note}</p>
          </div>
        </div>
      </Part>

      <Part id="lessons" title={t.path.title} lead={t.path.lead}>
        <div className="units mt-10 sm:mt-14">
          {units.map((c) => (
            <Link key={c.id} href={`${to(PATH_ROOT)}#trail-${c.id}`} className="group">
              <span className="coin">{TOPIC[c.lessons[0].id] ?? GLYPH.star}</span>
              <span>
                <span className={cn("block leading-snug font-semibold text-foreground", UNDERLINE)}>{c.title}</span>
                <span className="mt-1 block text-sm text-muted">
                  {c.lessons.length === 1 ? trailWords.oneLesson : fmt(trailWords.lessons, { n: c.lessons.length })}
                </span>
              </span>
            </Link>
          ))}
          <Link href={`${to(PATH_ROOT)}#trail-boss`} className="group">
            <span className="coin is-final">{GLYPH.bracket}</span>
            <span>
              <span className={cn("block leading-snug font-semibold text-foreground", UNDERLINE)}>{t.path.bracket}</span>
              <span className="mt-1 block text-sm text-muted">{trailWords.final}</span>
            </span>
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 sm:mt-12">
          <Button as="a" href={to(PATH_ROOT)} size="lg" className="max-sm:w-full">
            {t.path.cta}
          </Button>
          <p className="text-muted">{t.path.note}</p>
        </div>
      </Part>

      {/* Each session plays here in a pop-up, with what it covers and its
          chapters. Dates, speakers and chapters: talks.ts. */}
      <Part id="sessions" title={t.sessions.title} lead={t.sessions.intro} soft>
        <div className="mt-10 grid items-start gap-x-14 gap-y-8 lg:grid-cols-[1.12fr_0.88fr]">
          <SessionCard talk={first} labels={dict.session} playerLabels={dict.library} />
          <ul className="divide-y divide-border lg:-mt-3.5">
            {others.map((talk) => (
              <li key={talk.href}>
                <SessionCard row talk={talk} labels={dict.session} playerLabels={dict.library} />
              </li>
            ))}
          </ul>
        </div>
        <ArrowLink href={TALKS_ARCHIVE_URL} external className="mt-6 min-h-11">
          {t.sessions.archive}
        </ArrowLink>
      </Part>

      <Part id="ls-dyna" title={t.videos.title} lead={t.videos.intro}>
        <ul className="mt-10 grid gap-x-5 gap-y-7 sm:grid-cols-3">
          {series.map((s) => {
            const list = episodes.filter((e) => e.series === s.key);
            return (
              <li key={s.key}>
                <Link
                  href={`${to(LIBRARY_PATH)}#${s.key}`}
                  className="group grid grid-cols-[8.4rem_minmax(0,1fr)] gap-x-4 sm:block"
                >
                  <span className="relative block self-start">
                    <Media
                      src={asset(`/images/youtube/${list[Math.min(4, list.length - 1)].slug}.webp`)}
                      alt=""
                      className="aspect-video rounded-xl sm:rounded-2xl"
                    />
                    <Length small>{fmt(t.videos.count, { n: list.length })}</Length>
                  </span>
                  <span className="block sm:mt-5">
                    <h3 className={cn("text-headline text-foreground", UNDERLINE)}>{dict.library.series[s.key].title}</h3>
                    <span className="mt-1.5 block text-sm leading-6 text-muted">{dict.library.series[s.key].body}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Button as="a" href={to(LIBRARY_PATH)} size="lg" className="mt-10 max-sm:w-full">
          {fmt(t.videos.all, counts["ls-dyna"])}
        </Button>
      </Part>

      {/* The one place the page asks for an address; gone once it has one. */}
      <UntilJoined>
        <section className="border-t border-border py-10 sm:py-14">
          <Container className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2 className="text-headline text-foreground">{t.later.title}</h2>
              <p className="mt-1 text-muted">{t.later.body}</p>
            </div>
            <Button as="a" href={to("/waitlist?track=academy")} variant="secondary" size="lg" className="max-sm:w-full">
              {t.later.cta}
            </Button>
          </Container>
        </section>
      </UntilJoined>
    </>
  );
}
