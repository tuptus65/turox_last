import { useEffect, useState } from 'react'
import { usePage } from '@inertiajs/react'
import { LiaCheckCircleSolid, LiaExclamationCircleSolid, LiaTimesSolid } from 'react-icons/lia'

import useI18n from '~/hooks/useI18n'

const DISMISS_AFTER_MS = 5000

export default function FlashToast() {
  const { t } = useI18n()
  const { flash } = usePage()
  const [isVisible, setIsVisible] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const message = flash.notice || flash.alert
  const type = flash.notice ? 'notice' : 'alert'

  useEffect(() => {
    setIsVisible(Boolean(message))
    setIsPaused(false)
  }, [message])

  useEffect(() => {
    if (!isVisible || isPaused) return undefined

    const timer = setTimeout(() => setIsVisible(false), DISMISS_AFTER_MS)
    return () => clearTimeout(timer)
  }, [isVisible, isPaused])

  if (!isVisible || !message) return null

  const Icon = type === 'notice' ? LiaCheckCircleSolid : LiaExclamationCircleSolid

  return (
    <div className="fixed bottom-10 left-1/2 z-[100] -translate-x-1/2">
      <div
        role={type === 'notice' ? 'status' : 'alert'}
        aria-live={type === 'notice' ? 'polite' : 'assertive'}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        className={`motion-safe:animate-bounce-in flex items-center gap-3 rounded-2xl border px-6 py-3 shadow-2xl ${
          type === 'notice'
            ? 'border-primary-500 bg-primary-700 text-white'
            : 'border-red-500 bg-red-600 text-white'
        }`}
      >
        <Icon aria-hidden="true" className="text-2xl" />
        <p className="text-sm font-bold tracking-wide">{message}</p>
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          aria-label={t('moja_flota.flash.close')}
          className="ml-2 rounded-full p-1 transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
        >
          <LiaTimesSolid aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
