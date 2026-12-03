import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import myPhoto from '@/app/myPhoto.png'

const stack = [
  { name: 'C++', icon: '/images/skills/cpp.svg' },
  { name: 'HTML', icon: '/images/skills/html.svg' },
  { name: 'CSS', icon: '/images/skills/css.svg' },
  { name: 'JavaScript', icon: '/images/skills/js.svg' },
  { name: 'Tailwind CSS', icon: '/images/skills/tailwind.svg' },
  { name: 'TypeScript', icon: '/images/skills/ts.svg' },
  { name: 'Next.js', icon: '/images/skills/nextjs.svg' },
]

const services = [
  {
    icon: '/images/icons/ui.svg',
    titleKey: 'service1Title',
    descKey: 'service1Desc',
  },
  {
    icon: '/images/icons/code.svg',
    titleKey: 'service2Title',
    descKey: 'service2Desc',
  },
  {
    icon: '/images/icons/globe.svg',
    titleKey: 'service3Title',
    descKey: 'service3Desc',
  },
] as const

const projects = [
  {
    number: '01',
    image:
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80',
    titleKey: 'project1Title',
    descKey: 'project1Desc',
    tags: ['Next.js', 'Tailwind CSS'],
  },
  {
    number: '02',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    titleKey: 'project2Title',
    descKey: 'project2Desc',
    tags: ['Next.js', 'TypeScript', 'next-intl'],
  },
  {
    number: '03',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    titleKey: 'project3Title',
    descKey: 'project3Desc',
    tags: ['TypeScript', 'Tailwind CSS'],
  },
] as const

export default function HomePage() {
  const t = useTranslations('Home')

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#041611] via-[#07261e] to-[#103c30] p-7 text-white shadow-[0_24px_60px_-15px_rgba(6,29,23,0.45)] sm:p-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#b6a45d]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative grid items-center gap-10 md:grid-cols-[1.25fr_0.75fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#b6a45d]/40 bg-[#b6a45d]/15 px-3.5 py-1.5 text-xs font-semibold text-[#eddca0] backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              {t('badge')}
            </span>

            <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.12]">
              {t('greeting')}{' '}
              <span className="bg-gradient-to-r from-[#eddca0] via-[#d6be6b] to-[#b6a45d] bg-clip-text text-transparent">
                {t('name')}
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-emerald-50/85">
              {t('role')}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {stack.map((tech) => (
                <span
                  key={tech.name}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-emerald-50 backdrop-blur transition hover:border-[#b6a45d]/60 hover:bg-white/10"
                >
                  <Image
                    src={tech.icon}
                    alt={tech.name}
                    width={18}
                    height={18}
                    unoptimized
                    className="rounded"
                  />
                  {tech.name}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-xl bg-gradient-to-r from-[#d6be6b] to-[#b6a45d] px-6 py-3 text-sm font-bold text-[#061d17] shadow-lg shadow-[#b6a45d]/20 transition hover:brightness-105"
              >
                {t('contactBtn')} →
              </Link>
              <Link
                href="/about"
                className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
              >
                {t('aboutBtn')}
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[295px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-[#b6a45d]/70 bg-[#0b2c23] p-1.5 shadow-2xl">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <Image
                  src={myPhoto}
                  alt={t('name')}
                  fill
                  priority
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#041611]/80 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/15 bg-[#041611]/75 px-3 py-2 backdrop-blur-md">
                  <span className="text-xs font-bold text-white">
                    {t('name')}
                  </span>
                  <span className="rounded-md bg-[#b6a45d]/20 px-2 py-0.5 text-[10px] font-semibold text-[#eddca0]">
                    Next.js · TS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#b6a45d]/60 hover:shadow-md">
          <div className="mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-[#061d17] to-[#b6a45d]" />
          <p className="text-3xl font-extrabold tracking-tight text-[#061d17]">
            {t('stat1Value')}
          </p>
          <p className="mt-1 text-sm text-slate-600">{t('stat1Label')}</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#b6a45d]/60 hover:shadow-md">
          <div className="mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-[#061d17] to-[#b6a45d]" />
          <p className="text-3xl font-extrabold tracking-tight text-[#061d17]">
            {t('stat2Value')}
          </p>
          <p className="mt-1 text-sm text-slate-600">{t('stat2Label')}</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#b6a45d]/60 hover:shadow-md">
          <div className="mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-[#061d17] to-[#b6a45d]" />
          <p className="text-3xl font-extrabold tracking-tight text-[#061d17]">
            {t('stat3Value')}
          </p>
          <p className="mt-1 text-sm text-slate-600">{t('stat3Label')}</p>
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {t('servicesTitle')}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {t('servicesSubtitle')}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.titleKey}
              className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-[#b6a45d]/70 hover:shadow-lg"
            >
              <div className="inline-flex rounded-2xl bg-emerald-50 p-1.5 ring-1 ring-emerald-100 transition group-hover:ring-[#b6a45d]/50">
                <Image
                  src={service.icon}
                  alt={t(service.titleKey)}
                  width={44}
                  height={44}
                  unoptimized
                  className="rounded-xl"
                />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {t(service.titleKey)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {t(service.descKey)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {t('projectsTitle')}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {t('projectsSubtitle')}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs transition hover:-translate-y-1.5 hover:border-[#b6a45d]/70 hover:shadow-xl"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={project.image}
                    alt={t(project.titleKey)}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041611]/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-lg bg-[#041611]/80 px-2.5 py-1 text-xs font-bold text-[#eddca0] backdrop-blur-sm">
                    {project.number}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900">
                    {t(project.titleKey)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t(project.descKey)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 px-6 pb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-[#041611] via-[#092920] to-[#113d31] p-8 text-white shadow-xl sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-10">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#b6a45d]/20 blur-2xl" />
        <div className="relative">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t('ctaTitle')}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-emerald-50/80">
            {t('ctaDesc')}
          </p>
        </div>

        <Link
          href="/contact"
          className="relative mt-6 inline-block shrink-0 rounded-xl bg-gradient-to-r from-[#d6be6b] to-[#b6a45d] px-6 py-3 text-sm font-bold text-[#061d17] shadow-lg transition hover:brightness-105 sm:mt-0"
        >
          {t('ctaBtn')} →
        </Link>
      </section>
    </div>
  )
}
