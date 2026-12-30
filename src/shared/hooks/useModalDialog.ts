import { useEffect, useRef } from 'react'

/** Sincroniza um <dialog> nativo com o estado do React (foco e Esc já vêm do navegador). */
export function useModalDialog(isOpen: boolean) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  return ref
}
