import { createContext, useContext } from 'react'

/** { isOpen, open(), close() }, provided by ChatProvider. */
export const ChatContext = createContext(null)
export const useChat = () => useContext(ChatContext)
