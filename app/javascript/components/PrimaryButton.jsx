// `as` pozwala wyrenderować ten sam wygląd jako <Link> (nawigacja) zamiast
// <button> (submit formularza) — patrz Inertia <Link> jako CTA na Users/Index.
export default function PrimaryButton({ as: Component = 'button', className = '', ...props }) {
  return (
    <Component
      type={Component === 'button' ? 'button' : undefined}
      className={`inline-flex items-center justify-center rounded-md bg-primary-700 px-4 py-3 text-sm font-semibold text-white hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 disabled:opacity-60 ${className}`}
      {...props}
    />
  )
}
