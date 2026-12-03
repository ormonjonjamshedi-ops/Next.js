import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import myPhoto from '@/app/myPhoto.png'

const workspaceImage =
  'https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=1200&q=80'

const skills = [
  { name: 'C++', descKey: 'skillCpp', icon: '/images/skills/cpp.svg' },
  { name: 'HTML', descKey: 'skillHtml', icon: '/images/skills/html.svg' },
  { name: 'CSS', descKey: 'skillCss', icon: '/images/skills/css.svg' },
  { name: 'JavaScript', descKey: 'skillJs', icon: '/images/skills/js.svg' },
  {
    name: 'Tailwind CSS',
    descKey: 'skillTailwind',
    icon: '/images/skills/tailwind.svg',
  },
  { name: 'TypeScript', descKey: 'skillTs', icon: '/images/skills/ts.svg' },
  { name: 'Next.js', descKey: 'skillNext', icon: '/images/skills/nextjs.svg' },
] as const

const highlights = [
  {
    icon: '/images/icons/code.svg',
    titleKey: 'card1Title',
    descKey: 'card1Desc',
  },
  {
    icon: '/images/icons/ui.svg',
    titleKey: 'card2Title',
    descKey: 'card2Desc',
  },
  {
    icon: '/images/icons/globe.svg',
    titleKey: 'card3Title',
    descKey: 'card3Desc',
  },
] as const

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Metadata' })

  return {
    title: t('aboutTitle'),
  }
}

export default function AboutPage() {
  const t = useTranslations('About')

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6 sm:py-16">
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_20px_50px_-15px_rgba(6,29,23,0.1)] sm:p-10">
        <div className="grid items-center gap-8 md:grid-cols-[1.25fr_0.75fr]">
          <div>
            <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-100">
              {t('badge')}
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t('title')}
            </h1>

            <p className="mt-4 leading-relaxed text-slate-600">
              {t('description')}
            </p>

            <p className="mt-3 leading-relaxed text-slate-600">
              {t('description2')}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  {t('quickRoleLabel')}
                </p>
                <p className="mt-1 text-xs font-bold text-[#061d17]">
                  {t('quickRoleValue')}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  {t('quickFocusLabel')}
                </p>
                <p className="mt-1 text-xs font-bold text-[#061d17]">
                  {t('quickFocusValue')}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  {t('quickLangLabel')}
                </p>
                <p className="mt-1 text-xs font-bold text-[#061d17]">
                  {t('quickLangValue')}
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[290px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-[#b6a45d] bg-[#061d17] p-1.5 shadow-xl">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <Image
                  src={myPhoto}
                  alt={t('title')}
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid items-center gap-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-10 md:grid-cols-2">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-[#b6a45d]/40 bg-slate-100 shadow-lg">
          <Image
            src={workspaceImage}
            alt={t('workspaceTitle')}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {t('workspaceTitle')}
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            {t('workspaceDesc')}
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          {t('skillsTitle')}
        </h2>
        <p className="mt-2 text-sm text-slate-600">{t('skillsSubtitle')}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:-translate-y-0.5 hover:border-[#b6a45d] hover:bg-white hover:shadow-md"
            >
              <Image
                src={skill.icon}
                alt={skill.name}
                width={42}
                height={42}
                unoptimized
                className="shrink-0 rounded-xl shadow-xs"
              />
              <div>
                <p className="text-sm font-bold text-[#061d17]">{skill.name}</p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {t(skill.descKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-bold tracking-tight text-slate-900">
          {t('highlightsTitle')}
        </h2>

        <div className="grid gap-6 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.titleKey}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#b6a45d]/70 hover:shadow-md"
            >
              <Image
                src={item.icon}
                alt={t(item.titleKey)}
                width={42}
                height={42}
                unoptimized
                className="rounded-xl"
              />
              <h3 className="mt-4 text-base font-bold text-[#061d17]">
                {t(item.titleKey)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {t(item.descKey)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#041611] via-[#092920] to-[#113d31] p-8 text-white shadow-xl sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-10">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#b6a45d]/20 blur-2xl" />
        <div className="relative">
          <h2 className="text-2xl font-bold tracking-tight">
            {t('ctaTitle')}
          </h2>
          <p className="mt-2 text-sm text-emerald-50/80">{t('ctaDesc')}</p>
        </div>

        <Link
          href="/contact"
          className="relative mt-6 inline-block shrink-0 rounded-xl bg-gradient-to-r from-[#d6be6b] to-[#b6a45d] px-6 py-3 text-sm font-bold text-[#061d17] shadow-lg transition hover:brightness-105 sm:mt-0"
        >
          {t('contactBtn')} →
        </Link>
      </section>
    </div>
  )
}
