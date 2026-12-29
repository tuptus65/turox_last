import InputError from '~/components/InputError'

export default function FormField({ id, label, error, type = 'text', hint, className = '', ...inputProps }) {
  const errorId = `${id}-error`
  const hintId = hint ? `${id}-hint` : undefined
  const describedBy = [error ? errorId : null, hintId].filter(Boolean).join(' ') || undefined

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
          {hint}
        </p>
      )}
      {/* dark:border-gray-400 (nie -600) i dark:focus:*-primary-300 (nie
          -600) — na własnym dark:bg-gray-900 tego pola, obramowanie
          -600/pierścień fokusu primary-600 dawały odpowiednio ~1.9:1 i
          ~1.9:1 względem otaczającej karty (dark:bg-gray-800), poniżej
          wymaganych 3:1 dla elementu UI/wskaźnika fokusu (WCAG 1.4.11) —
          klawiaturowy fokus praktycznie niewidoczny w trybie ciemnym.
          gray-400 daje 5.78:1, primary-300 4.43:1 (ten sam odcień, którym
          IconAction już posługuje się w trybie ciemnym gdzie indziej). */}
      <input
        id={id}
        name={id}
        type={type}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className={`mt-1 block w-full rounded-md shadow-sm dark:bg-gray-900 dark:text-gray-100 ${
          error
            ? 'border-red-400 focus:border-red-600 focus:ring-red-600 dark:border-red-500 dark:focus:border-red-400 dark:focus:ring-red-400'
            : 'border-gray-300 focus:border-primary-600 focus:ring-primary-600 dark:border-gray-400 dark:focus:border-primary-300 dark:focus:ring-primary-300'
        }`}
        {...inputProps}
      />
      <InputError id={errorId} error={error} />
    </div>
  )
}
