import { createContext, useContext } from 'react'

/** { isReady, goTo(sectionId) }, provided by TransitionProvider. */
export const TransitionContext = createContext(null)
export const useTransition = () => useContext(TransitionContext)
