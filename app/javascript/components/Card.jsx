// Generic bordered/rounded white content box — same visual language as
// Table (border-gray-200, shadow-sm), but padded for form-style content
// instead of a table's own cell padding.
export default function Card({ children, className = '' }) {
  return (
    <div className={`rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 ${className}`}>
      {children}
    </div>
  )
}
