// import React from 'react'
import {create} from 'zustand'

const useConversation = create((set, get) => ({
    selectedConversation: null,
    setSelectedConversation: (selectedConversation) => {
        // Clear unread when selecting a conversation
        if (selectedConversation?._id) {
            get().clearUnread(selectedConversation._id);
        }
        set({selectedConversation});
    },
    messages: [],
    setMessages: (messages) => set({messages}),
    unreadMessages: {}, // { conversationId: count }
    incrementUnread: (conversationId) => set((state) => ({
        unreadMessages: {
            ...state.unreadMessages,
            [conversationId]: (state.unreadMessages[conversationId] || 0) + 1
        }
    })),
    clearUnread: (conversationId) => set((state) => ({
        unreadMessages: {
            ...state.unreadMessages,
            [conversationId]: 0
        }
    })),
    clearAllUnread: () => set({ unreadMessages: {} }),
    getTotalUnread: () => {
        const state = get();
        return Object.values(state.unreadMessages).reduce((sum, count) => sum + count, 0);
    }
})) 

export default useConversation