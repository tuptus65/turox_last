import InputError from '~/components/InputError'

export default function CheckboxField({ id, label, error, hint, className = '', ...inputProps }) {
  const errorId = `${id}-error`
  const hintId = hint ? `${id}-hint` : undefined
  const describedBy = [error ? errorId : null, hintId].filter(Boolean).join(' ') || undefined

  return (
    <div className={className}>
      <div className="flex items-start gap-2">
        {/* Ten sam fix kontrastu obramowania co FormField/SelectField (patrz
            komentarz tam) — dark:border-gray-400, nie -600. */}
        <input
          id={id}
          name={id}
          type="checkbox"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className="mt-0.5 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-600 dark:border-gray-400 dark:bg-gray-900"
          {...inputProps}
        />
        <label htmlFor={id} className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      </div>
      {hint && (
        <p id={hintId} className="mt-0.5 ml-6 text-xs text-gray-500 dark:text-gray-400">
          {hint}
        </p>
      )}
      <InputError id={errorId} error={error} />
    </div>
  )
}
