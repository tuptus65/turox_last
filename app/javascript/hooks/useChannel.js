import { useEffect, useRef } from 'react'

import getConsumer from '~/lib/cable'

// Thin wrapper around an Action Cable subscription: subscribes to
// `channelName` (+ optional params, e.g. { id: vehicle.id }) on mount, calls
// `onReceived` for every broadcast, and unsubscribes on unmount / when the
// params change. `onReceived` is read from a ref so callers don't need to
// memoize it themselves.
export default function useChannel(channelName, params, onReceived) {
    const callbackRef = useRef(onReceived)
    callbackRef.current = onReceived

    const paramsKey = JSON.stringify(params)

    useEffect(() => {
        const subscription = getConsumer().subscriptions.create(
            { channel: channelName, ...params },
            { received: (data) => callbackRef.current(data) }
        )

        return () => subscription.unsubscribe()
        // eslint-disable-next-line react-hooks/exhaustive-deps -- params represented by paramsKey
    }, [ channelName, paramsKey ])
}
