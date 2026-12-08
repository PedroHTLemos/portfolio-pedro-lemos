import type { Lang } from '@/data/types'
import { messages } from '@/data'
import { SectionTitle } from '@/components/SectionTitle'
import { ExternalLink } from '@/components/ExternalLink'

export function Courses({ lang }: { lang: Lang }) {
  const t = messages[lang].courses

  return (
    <section id="cursos" aria-labelledby="cursos-titulo" className="scroll-mt-24 border-t border-border mx-auto max-w-content px-4 py-20 md:px-6">
      <SectionTitle id="cursos-titulo" eyebrow={t.eyebrow}>{t.title}</SectionTitle>
      <p className="mt-4 max-w-2xl text-muted">{t.intro}</p>

      <ul className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-2">
        {t.items.map((course) => (
          <li key={course.title} className="border-t border-border pt-6">
            <p className="font-mono text-xs lowercase text-subtle">
              {course.kind} · {course.date}
            </p>
            <h3 className="mt-2 font-sans tracking-[-0.03em] text-xl font-semibold text-fg">{course.title}</h3>
            <p className="mt-1 text-[15px] text-muted">{course.institution}</p>
            {course.topics && course.topics.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {course.topics.map((topic) => (
                  <li key={topic} className="rounded border border-border px-2 py-0.5 text-xs text-muted">
                    {topic}
                  </li>
                ))}
              </ul>
            )}
            {course.certificateUrl && (
              <p className="mt-4 text-sm">
                <ExternalLink href={course.certificateUrl} lang={lang} className="link">
                  {t.certificateCta} ↗
                </ExternalLink>
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
