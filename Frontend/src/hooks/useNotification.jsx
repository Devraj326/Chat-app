import { useEffect, useState } from 'react';

const useNotification = () => {
    const [permission, setPermission] = useState(Notification.permission);

    useEffect(() => {
        // Request notification permission on mount
        if (Notification.permission === 'default') {
            Notification.requestPermission().then(perm => {
                setPermission(perm);
            });
        }
    }, []);

    const showNotification = (title, options = {}) => {
        if (permission === 'granted') {
            const notification = new Notification(title, {
                icon: '/chat-icon.png', // You can add a chat icon to your public folder
                badge: '/chat-icon.png',
                ...options
            });

            // Auto close notification after 5 seconds
            setTimeout(() => {
                notification.close();
            }, 5000);

            // Focus window when notification is clicked
            notification.onclick = () => {
                window.focus();
                notification.close();
            };

            return notification;
        }
        return null;
    };

    const requestPermission = async () => {
        const perm = await Notification.requestPermission();
        setPermission(perm);
        return perm;
    };

    return {
        permission,
        showNotification,
        requestPermission,
        isSupported: 'Notification' in window
    };
};

export default useNotification;
