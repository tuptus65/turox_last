import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'

// Thin wrapper around Headless UI's Dialog — focus trap, initial/restore
// focus, Escape-to-close and backdrop-click-to-close all come for free from
// Dialog itself, nothing to add here. Same bordered/rounded panel language
// as Card, since this is really "a Card that floats over the page".
export default function Modal({ open, onClose, title, children, maxWidth = 'max-w-md' }) {
  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className={`w-full ${maxWidth} mx-4 rounded-lg border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-800`}>
          {title && (
            <DialogTitle className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</DialogTitle>
          )}
          {children}
        </DialogPanel>
      </div>
    </Dialog>
  )
}
