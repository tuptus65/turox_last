export default function InputError({ id, error, className = '' }) {
  const message = Array.isArray(error) ? error.join(', ') : error
  if (!message) return null

  return (
    <p id={id} className={`mt-1 text-sm text-red-600 dark:text-red-400 ${className}`}>
      {message}
    </p>
  )
}
