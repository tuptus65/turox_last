import InputError from '~/components/InputError'

// FormField, tylko <textarea> zamiast <input> — dla pól, gdzie jedna linia
// nie wystarcza (patrz Expense#description). Te same klasy obramowania/
// fokusu co FormField/SelectField (patrz komentarz tam o kontraście w
// trybie ciemnym) — jedno źródło prawdy dla wyglądu pól formularza.
export default function TextareaField({ id, label, error, hint, className = '', rows = 3, ...textareaProps }) {
  const errorId = `${id}-error`
  const hintId = hint ? `${id}-hint` : undefined
  const describedBy = [ error ? errorId : null, hintId ].filter(Boolean).join(' ') || undefined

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
      <textarea
        id={id}
        name={id}
        rows={rows}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className={`mt-1 block w-full rounded-md shadow-sm dark:bg-gray-900 dark:text-gray-100 ${
          error
            ? 'border-red-400 focus:border-red-600 focus:ring-red-600 dark:border-red-500 dark:focus:border-red-400 dark:focus:ring-red-400'
            : 'border-gray-300 focus:border-primary-600 focus:ring-primary-600 dark:border-gray-400 dark:focus:border-primary-300 dark:focus:ring-primary-300'
        }`}
        {...textareaProps}
      />
      <InputError id={errorId} error={error} />
    </div>
  )
}
