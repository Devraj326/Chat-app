import { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext();

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within SettingsProvider');
    }
    return context;
};

const defaultSettings = {
    notifications: {
        sound: true,
        desktop: true,
        messagePreview: true,
        vibration: true
    },
    chat: {
        enterToSend: true,
        showTimestamps: true,
        showOnlineStatus: true,
        messageGrouping: true,
        emojiSize: 'medium'
    },
    privacy: {
        readReceipts: true,
        typingIndicator: true,
        lastSeen: true,
        profileVisibility: 'everyone'
    },
    gaming: {
        showCurrentGame: true,
        autoStatus: true,
        richPresence: true
    },
    appearance: {
        fontSize: 'medium',
        messageSpacing: 'comfortable',
        avatarStyle: 'circle',
        compactMode: false
    }
};

export const SettingsProvider = ({ children }) => {
    const [settings, setSettings] = useState(() => {
        const saved = localStorage.getItem('chat-settings');
        return saved ? JSON.parse(saved) : defaultSettings;
    });

    useEffect(() => {
        localStorage.setItem('chat-settings', JSON.stringify(settings));
    }, [settings]);

    const updateSetting = (category, key, value) => {
        setSettings(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [key]: value
            }
        }));
    };

    const resetSettings = () => {
        setSettings(defaultSettings);
    };

    return (
        <SettingsContext.Provider value={{ settings, updateSetting, resetSettings }}>
            {children}
        </SettingsContext.Provider>
    );
};
