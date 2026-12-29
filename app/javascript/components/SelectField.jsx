import InputError from '~/components/InputError'

// Dwa sposoby podania <option>: przekazać `children` bezpośrednio (pełna
// kontrola) albo `options` ({ value, label }[]) + opcjonalne `includeBlank`
// dla typowego przypadku listy opcji sterowanej danymi.
export default function SelectField({
  id,
  label,
  error,
  className = '',
  children,
  options,
  includeBlank,
  blankLabel = '',
  ...selectProps
}) {
  const errorId = `${id}-error`

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </label>
      {/* Ten sam fix co FormField (patrz komentarz tam) — dark:border-600 i
          dark:focus:*-primary-600 dawały <2:1 względem otaczającej karty w
          trybie ciemnym, poniżej wymaganych 3:1 dla obramowania pola i
          pierścienia fokusu. */}
      <select
        id={id}
        name={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`mt-1 block w-full rounded-md shadow-sm dark:bg-gray-900 dark:text-gray-100 ${
          error
            ? 'border-red-400 focus:border-red-600 focus:ring-red-600 dark:border-red-500 dark:focus:border-red-400 dark:focus:ring-red-400'
            : 'border-gray-300 focus:border-primary-600 focus:ring-primary-600 dark:border-gray-400 dark:focus:border-primary-300 dark:focus:ring-primary-300'
        }`}
        {...selectProps}
      >
        {options
          ? [
              includeBlank && (
                <option key="" value="">
                  {blankLabel}
                </option>
              ),
              ...options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              )),
            ]
          : children}
      </select>
      <InputError id={errorId} error={error} />
    </div>
  )
}
