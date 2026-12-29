import { LiaChevronDownSolid, LiaChevronUpSolid } from 'react-icons/lia'

import Card from '~/components/Card'
import IconAction from '~/components/IconAction'
import useCollapsed from '~/hooks/useCollapsed'
import useI18n from '~/hooks/useI18n'

// Card z nagłówkiem, który da się zwinąć — stan zwinięcia trzyma
// useCollapsed (localStorage, wspólny dla wszystkich pojazdów pod danym
// `storageKey`). Treść jest odmontowywana, nie tylko ukrywana przez CSS —
// te sekcje bywają duże (pełna historia zdarzeń z CEPiK), więc zwinięcie ma
// realnie odciążyć DOM, nie tylko wizualnie schować zawartość. Dlatego
// świadomie bez aria-controls: wskazywałby na element, którego po zwinięciu
// nie ma już w DOM (dangling reference) — aria-expanded na przycisku w
// pełni opisuje stan (wzorzec WAI-ARIA APG dla "disclosure").
// Przycisk to IconAction (nie goły <button>) — ten sam dotykowy cel 44×44px
// i tooltip/aria-label co reszta ikonowych akcji w aplikacji.
export default function CollapsibleSection({ storageKey, title, children }) {
  const { t } = useI18n()
  const [ collapsed, setCollapsed ] = useCollapsed(storageKey)

  const toggleLabel = collapsed
    ? t('moja_flota.common.expand_section', { section: title })
    : t('moja_flota.common.collapse_section', { section: title })

  return (
    <Card>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{title}</h2>
        <IconAction
          icon={collapsed ? LiaChevronDownSolid : LiaChevronUpSolid}
          label={toggleLabel}
          aria-expanded={!collapsed}
          onClick={() => setCollapsed((value) => !value)}
          className="text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
        />
      </div>

      {!collapsed && <div>{children}</div>}
    </Card>
  )
}
