export default function TableHead({ children, className = '' }) {
  return (
    <thead
      className={`sticky top-0 z-10 bg-gray-50 [&_th]:border-b [&_th]:border-gray-200 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:text-xs [&_th]:font-semibold [&_th]:tracking-wide [&_th]:text-gray-600 [&_th]:uppercase dark:bg-gray-900/60 dark:[&_th]:border-gray-700 dark:[&_th]:text-gray-400 ${className}`}
    >
      {children}
    </thead>
  )
}
