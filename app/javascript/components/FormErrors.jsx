// Wyświetla wyłącznie błędy niezwiązane z konkretnym polem (errors.base) —
// błędy poszczególnych pól pokazuje FormField/SelectField bezpośrednio przy nich.
export default function FormErrors({ errors, id = 'form-errors' }) {
  const messages = [].concat(errors?.base ?? []).filter(Boolean)
  if (messages.length === 0) return null

  return (
    <div
      id={id}
      role="alert"
      aria-live="polite"
      className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
    >
      <ul className="list-disc space-y-1 pl-5">
        {messages.map((message, index) => (
          <li key={index}>{message}</li>
        ))}
      </ul>
    </div>
  )
}
