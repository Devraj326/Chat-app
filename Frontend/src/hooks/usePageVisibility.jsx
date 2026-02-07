import { useEffect } from 'react';
import useConversation from '../zustand/useConversation';

/**
 * Hook to handle page visibility changes
 * Clears unread count for selected conversation when user comes back to the tab
 */
const usePageVisibility = () => {
    const { selectedConversation, clearUnread } = useConversation();

    useEffect(() => {
        const handleVisibilityChange = () => {
            // When user returns to the tab and has a conversation open, clear its unread count
            if (!document.hidden && selectedConversation?._id) {
                clearUnread(selectedConversation._id);
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [selectedConversation, clearUnread]);
};

export default usePageVisibility;
