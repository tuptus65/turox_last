// `className` (np. spacing typu mt-6) idzie na zewnętrzne pudełko — inaczej
// margines trafiałby na wewnętrzny <table>, zostając "uwięziony" wewnątrz
// zaokrąglonej ramki jako pusty pasek zamiast dawać odstęp na zewnątrz.
export default function Table({ children, className = '' }) {
  return (
    <div
      className={`overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800 ${className}`}
    >
      <table className="w-full border-separate border-spacing-0 text-left text-sm">{children}</table>
    </div>
  )
}
