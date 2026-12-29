import { useState } from 'react'
import { Link, router, usePage } from '@inertiajs/react'
import FlashToast from '~/components/FlashToast'
import SkipLink from '~/components/SkipLink'
import useI18n from '~/hooks/useI18n'

import {
  root_path,
} from '~/routes'
import AppNavigation from "./AppNavigation";

export default function AppLayout({ children }) {
  const { url } = usePage()
  const { current_user } = usePage().props
  const { t } = useI18n()

  // Sprawdzamy czy to strona główna (zazwyczaj '/' lub root_path)
  const isRootPage = url === '/'

  return (
      <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">
        <SkipLink />

        <AppNavigation />
        <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 py-3.5">
          {children}
        </main>

        <footer className="mx-auto max-w-4xl px-4 py-3.5 text-center text-sm text-gray-600 dark:text-gray-400">
          {isRootPage ? (
              <div className="flex flex-col items-center justify-center space-y-2 sm:flex-row sm:space-x-4 sm:space-y-0">
                <span>{t('common.footer.copyright', { year: new Date().getFullYear() })}</span>
              </div>
          ) : (
              <div>
                {t('common.footer.copyright', { year: new Date().getFullYear() })}
              </div>
          )}
        </footer>

        <FlashToast />
      </div>
  )
}