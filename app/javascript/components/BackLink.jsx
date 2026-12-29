import { Link } from '@inertiajs/react'
import { LiaArrowLeftSolid } from 'react-icons/lia'
import SecondaryButton from '~/components/SecondaryButton'

// Nawigacja wstecz jako SecondaryButton (as={Link}) zamiast gołego linku —
// wyraźna, 44px-owa afordancja "to jest klikalne" (patrz komentarz w
// SecondaryButton), dalej semantycznie prawdziwy <a href>, nie <button>.
export default function BackLink({ href, children }) {
  return (
    <SecondaryButton as={Link} href={href} className="mb-4">
      <LiaArrowLeftSolid aria-hidden="true" />
      {children}
    </SecondaryButton>
  )
}
