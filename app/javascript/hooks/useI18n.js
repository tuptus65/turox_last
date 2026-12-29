import { I18n } from 'i18n-js'
import { usePage } from '@inertiajs/react'

import pl from '~/locales/pl.json'
import en from '~/locales/en.json'

// Singleton instance shared across renders/components — merges every
// exported locale file (see config/i18n.yml) into one translations tree.
const i18n = new I18n({ ...pl, ...en }, { defaultLocale: 'pl' })

export default function useI18n() {
    const { props } = usePage()
    const locale = props.locale || 'pl'
    i18n.locale = locale

    function t(key, options = {}) {
        return i18n.t(key, options)
    }

    // Rails' Model.human_attribute_name(attr) equivalent, reading
    // activerecord.attributes.<model>.<attribute> from the same translations
    // the backend uses for validation error messages — one source of truth.
    function h(modelName, attribute) {
        return t(`activerecord.attributes.${modelName.toLowerCase()}.${attribute}`)
    }

    return { t, h, locale, i18n }
}
