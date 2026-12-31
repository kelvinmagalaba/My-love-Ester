import { createContext, useContext } from 'react'

// The dedication always opens in English, independent of the browser locale.
export const Language = createContext('en')
const english = (en) => en
const kiswahili = (_, sw) => sw
export function useWords() {
  return useContext(Language) === 'sw' ? kiswahili : english
}
