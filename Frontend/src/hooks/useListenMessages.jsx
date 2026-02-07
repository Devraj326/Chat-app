import React, { useEffect } from 'react'
import { useSocketContext } from '../context/SocketContext';
import useConversation from '../zustand/useConversation';
import useNotification from './useNotification';

import notificationSound from '../assets/sounds/notification.mp3';

const useListenMessages = () => {
  const {socket} = useSocketContext();
  const {messages, setMessages, selectedConversation, incrementUnread} = useConversation();
  const {showNotification} = useNotification();

  useEffect(() => {
    socket?.on("newMessage",(newMessage) => {
        newMessage.shouldShake = true;
        
        // Check if message is for current conversation
        const isMessageForCurrentChat = selectedConversation?._id === newMessage.senderId;
        
        // Play notification sound for all messages
        const sound = new Audio(notificationSound);
        sound.play().catch(err => console.log('Sound play failed:', err));
        
        if (!isMessageForCurrentChat) {
            // Increment unread count for the conversation
            incrementUnread(newMessage.senderId);
        }
        
        // Show browser notification if:
        // 1. Tab is not visible (document.hidden) OR
        // 2. Message is not from current conversation
        if (document.hidden || !isMessageForCurrentChat) {
            showNotification('New Message 💬', {
                body: `${newMessage.senderName || 'Someone'}: ${newMessage.message.substring(0, 50)}${newMessage.message.length > 50 ? '...' : ''}`,
                tag: newMessage.senderId, // Prevents duplicate notifications from same sender
                requireInteraction: false,
                vibrate: [200, 100, 200] // Vibration pattern for mobile devices
            });
        }
        
        setMessages([...messages,newMessage]);
    });

    // Listen for reaction updates
    socket?.on("messageReaction", ({ messageId, reactions }) => {
        setMessages(prevMessages => 
            prevMessages.map(msg => 
                msg._id === messageId ? { ...msg, reactions } : msg
            )
        );
    });

    return () => {
        socket?.off("newMessage");
        socket?.off("messageReaction");
    };
  },[socket, messages, setMessages, selectedConversation, incrementUnread, showNotification]);
}

export default useListenMessages