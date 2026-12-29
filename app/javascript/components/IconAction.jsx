export default function IconAction({ as: Component = 'button', icon: Icon, label, className = '', iconClassName = '', ...props }) {
  return (
    <Component
      type={Component === 'button' ? 'button' : undefined}
      title={label}
      aria-label={label}
      // min-h/w-11 (44px) rather than relying on padding around the icon —
      // the WCAG/Apple/Google-recommended minimum touch target, since these
      // sit in dense table rows a fleet_user might tap from a phone.
      className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 ${className}`}
      {...props}
    >
      {/* text-2xl (24px), nie text-lg (18px) — sam padding do 44px celu
          dotykowego spełniał WCAG, ale sam glif przy 18px jest nieczytelny
          na telefonie (ten sam wniosek co w fleetalert, potwierdzony tam na
          żywym urządzeniu) — detale ikony zlewają się. 24px nadal zostawia
          solidny margines w polu 44px. */}
      <Icon aria-hidden="true" className={`text-2xl ${iconClassName}`} />
    </Component>
  )
}
