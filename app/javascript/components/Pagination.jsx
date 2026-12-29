import { Link } from '@inertiajs/react'

import useI18n from '~/hooks/useI18n'

const linkClasses =
  'rounded-md px-3 py-1 text-gray-700 hover:bg-primary-50 dark:text-gray-300 dark:hover:bg-primary-950'
const currentClasses = 'rounded-md bg-primary-700 px-3 py-1 font-semibold text-white'
const disabledClasses = 'rounded-md px-3 py-1 text-gray-300 dark:text-gray-700'

function NavLink({ page, disabled, hrefForPage, children, label }) {
  if (disabled) {
    return (
      <span className={disabledClasses} aria-hidden="true">
        {children}
      </span>
    )
  }

  return (
    <Link href={hrefForPage(page)} className={linkClasses}>
      <span aria-hidden="true">{children}</span>
      <span className="sr-only">{label}</span>
    </Link>
  )
}

export default function Pagination({ pagination, hrefForPage }) {
  const { t } = useI18n()
  const { page, pages, count, series } = pagination
  if (pages <= 1) return null

  return (
    <nav aria-label={t('moja_flota.pagination.nav_label')} className="mt-6 flex items-center justify-between text-sm">
      <p className="text-gray-600 dark:text-gray-400">
        {t('pagination.summary', { page, pages, count, result: t('pagination.result', { count }) })}
      </p>

      <ul className="flex items-center gap-1">
        <li>
          <NavLink page={1} disabled={page === 1} hrefForPage={hrefForPage} label={t('pagination.first')}>
            «
          </NavLink>
        </li>
        <li>
          <NavLink page={page - 1} disabled={page === 1} hrefForPage={hrefForPage} label={t('pagination.previous')}>
            ‹
          </NavLink>
        </li>

        {series.map((item, index) =>
          item === 'gap' ? (
            // eslint-disable-next-line react/no-array-index-key
            <li key={`gap-${index}`} aria-hidden="true" className="px-2 text-gray-400 dark:text-gray-600">
              …
            </li>
          ) : (
            <li key={item}>
              <Link
                href={hrefForPage(Number(item))}
                aria-current={Number(item) === page ? 'page' : undefined}
                className={Number(item) === page ? currentClasses : linkClasses}
              >
                {item}
              </Link>
            </li>
          )
        )}

        <li>
          <NavLink page={page + 1} disabled={page === pages} hrefForPage={hrefForPage} label={t('pagination.next')}>
            ›
          </NavLink>
        </li>
        <li>
          <NavLink page={pages} disabled={page === pages} hrefForPage={hrefForPage} label={t('pagination.last')}>
            »
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}
