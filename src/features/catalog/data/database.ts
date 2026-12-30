import { createStore } from 'idb-keyval'

/** IndexedDB do navegador: comporta fotos, que não caberiam no localStorage. */
export const database = createStore('pm-imports', 'catalog')
