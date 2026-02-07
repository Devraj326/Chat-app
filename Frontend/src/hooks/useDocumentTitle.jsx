import { useEffect } from 'react';
import useConversation from '../zustand/useConversation';

const useDocumentTitle = () => {
    const { unreadMessages } = useConversation();

    useEffect(() => {
        const totalUnread = Object.values(unreadMessages).reduce((sum, count) => sum + count, 0);
        
        if (totalUnread > 0) {
            document.title = `(${totalUnread}) ChatApp - New Messages`;
        } else {
            document.title = 'ChatApp';
        }

        return () => {
            document.title = 'ChatApp';
        };
    }, [unreadMessages]);
};

export default useDocumentTitle;
