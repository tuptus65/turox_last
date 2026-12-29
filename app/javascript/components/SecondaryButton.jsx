// Niższy priorytet niż PrimaryButton — akcje pomocnicze obok głównej (np.
// "Anuluj" obok "Zapisz") i nawigacja wsteczna (patrz BackLink), gdzie sam
// tekstowy link nie dawał wystarczająco wyraźnej afordancji "to jest
// klikalne" na dotykowym ekranie (brak hovera). Ten sam polimorficzny `as`
// co PrimaryButton — renderuje się jako <Link> (prawdziwe <a href>,
// nawigacja) zamiast <button> (submit/JS), zachowując wygląd przycisku.
//
// border/text w kolorze primary (nie neutralny gray) — spójnie z tym, jak
// IconAction już wszędzie indziej w aplikacji sygnalizuje "to jest
// klikalne", nie jak osobny, "wyszarzały" wariant.
//
// W trybie ciemnym primary-200 (NIE primary-300, mimo że to akurat ten
// odcień IconAction używa gdzie indziej) — IconAction ma przezroczyste tło,
// więc realnie liczy się kontrast względem tła STRONY (gray-900, 5.36:1).
// SecondaryButton ma własne, jawne dark:bg-gray-800 (żeby przycisk miał
// czytelny kształt na teksturowanym bg-application, gdzie wypełnienie
// białe/gray-800 vs tło strony to i tak ~1:1 — obramowanie niesie tu cały
// ciężar afordancji kształtu) — a primary-300 na WŁASNYM tle gray-800 daje
// tylko 4.43:1, poniżej progu 4.5:1 dla tekstu. primary-200 na gray-800
// daje 6.59:1, z zapasem.
export default function SecondaryButton({ as: Component = 'button', className = '', ...props }) {
  return (
    <Component
      type={Component === 'button' ? 'button' : undefined}
      className={`inline-flex items-center justify-center gap-1.5 rounded-md border border-primary-700 bg-white px-4 py-3 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 dark:border-primary-200 dark:bg-gray-800 dark:text-primary-200 dark:hover:bg-primary-950 ${className}`}
      {...props}
    />
  )
}
