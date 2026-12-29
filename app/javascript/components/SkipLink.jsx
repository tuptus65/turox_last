import useI18n from '~/hooks/useI18n'

// Pierwszy fokusowalny element na stronie — niewidoczny, dopóki nie
// dostanie fokusu (Tab od samego początku strony), wtedy pozwala pominąć
// nawigację (logo, linki, ew. menu użytkownika) i przeskoczyć prosto do
// treści. Bez tego użytkownik klawiatury/czytnika ekranu przechodzi przez
// cały nagłówek na KAŻDEJ stronie, zanim dotrze do tego, po co tu przyszedł
// (WCAG 2.4.1 Bypass Blocks).
export default function SkipLink({ targetId = 'main-content' }) {
  const { t } = useI18n()

  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:rounded-md focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-white"
    >
      {t('nav.skip_to_content')}
    </a>
  )
}
