export default function TableRow({ children, className = '' }) {
  return (
    <tr
      className={`border-b border-gray-100 odd:bg-white even:bg-gray-50 hover:bg-primary-50 dark:border-gray-700 dark:odd:bg-gray-800 dark:even:bg-gray-800/70 dark:hover:bg-primary-950/40 [&>td]:px-4 [&>td]:py-3 ${className}`}
    >
      {children}
    </tr>
  )
}
