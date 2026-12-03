import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import ContactForm from '@/components/ContactForm'
import myPhoto from '@/app/myPhoto.png'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Metadata' })

  return {
    title: t('contactTitle'),
  }
}

export default function ContactPage() {
  const t = useTranslations('Contact')

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#041611] via-[#082920] to-[#103c30] p-8 text-white shadow-xl">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#b6a45d]/20 blur-2xl" />

          <div className="relative">
            <span className="inline-block rounded-full border border-[#b6a45d]/40 bg-[#b6a45d]/15 px-3.5 py-1 text-xs font-semibold text-[#eddca0]">
              {t('badge')}
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {t('title')}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-emerald-50/80">
              {t('subtitle')}
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#b6a45d]">
                  <Image
                    src={myPhoto}
                    alt={t('cardTitle')}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#eddca0]">
                    {t('cardTitle')}
                  </p>
                  <p className="mt-0.5 text-sm text-emerald-50">
                    {t('cardRole')}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#eddca0]">
                  {t('emailLabel')}
                </p>
                <a
                  href="mailto:ormonjon@example.com"
                  className="mt-1 block text-sm font-semibold text-white hover:underline"
                >
                  ormonjon@example.com
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#eddca0]">
                    {t('locationLabel')}
                  </p>
                  <p className="mt-1 text-sm text-white">
                    {t('locationValue')}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#eddca0]">
                    {t('hoursLabel')}
                  </p>
                  <p className="mt-1 text-sm text-white">{t('hoursValue')}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#eddca0]">
                  {t('topicsTitle')}
                </p>
                <ul className="mt-2.5 space-y-2 text-xs text-emerald-50/90">
                  <li className="flex items-start gap-2">
                    <span className="text-[#eddca0]">✓</span>
                    <span>{t('topic1')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#eddca0]">✓</span>
                    <span>{t('topic2')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#eddca0]">✓</span>
                    <span>{t('topic3')}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  )
}
