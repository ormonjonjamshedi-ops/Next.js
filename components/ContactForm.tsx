'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'

export default function ContactForm() {
  const t = useTranslations('Contact')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-xs">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#061d17] text-xl font-bold text-[#d6be6b]">
          ✓
        </div>
        <h2 className="text-xl font-bold text-slate-900">{t('successTitle')}</h2>
        <p className="mt-2 text-sm text-slate-600">{t('successText')}</p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 rounded-xl bg-[#061d17] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0e352b]"
        >
          {t('sendAnother')}
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div>
        <h2 className="text-xl font-bold text-slate-900">{t('formTitle')}</h2>
        <p className="mt-1 text-sm text-slate-500">{t('formSubtitle')}</p>
      </div>

      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          {t('formName')}
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('formNamePlaceholder')}
          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#061d17] focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          {t('formEmail')}
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('formEmailPlaceholder')}
          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#061d17] focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          {t('formMessage')}
        </label>
        <textarea
          id="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t('formMessagePlaceholder')}
          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#061d17] focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-[#061d17] px-6 py-3 text-sm font-semibold text-[#f5f5f0] transition hover:bg-[#0e352b]"
      >
        {t('submitBtn')}
      </button>
    </form>
  )
}
