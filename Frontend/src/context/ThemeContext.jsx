import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};

const themes = {
    default: {
        name: 'Default',
        primary: 'bg-sky-500',
        secondary: 'bg-gray-700',
        accent: 'text-blue-500',
        bgGradient: 'from-blue-900 via-purple-900 to-pink-900'
    },
    neonCyber: {
        name: 'Neon Cyber',
        primary: 'bg-cyan-500',
        secondary: 'bg-purple-900',
        accent: 'text-cyan-400',
        bgGradient: 'from-purple-900 via-blue-900 to-cyan-900'
    },
    gamingRed: {
        name: 'Gaming Red',
        primary: 'bg-red-600',
        secondary: 'bg-gray-900',
        accent: 'text-red-500',
        bgGradient: 'from-red-900 via-gray-900 to-black'
    },
    valorant: {
        name: 'Valorant',
        primary: 'bg-red-500',
        secondary: 'bg-gray-800',
        accent: 'text-red-400',
        bgGradient: 'from-gray-900 via-red-950 to-black'
    },
    csgo: {
        name: 'CS:GO',
        primary: 'bg-orange-500',
        secondary: 'bg-gray-800',
        accent: 'text-orange-400',
        bgGradient: 'from-orange-900 via-gray-900 to-black'
    },
    fortnite: {
        name: 'Fortnite',
        primary: 'bg-purple-600',
        secondary: 'bg-blue-900',
        accent: 'text-purple-400',
        bgGradient: 'from-purple-800 via-blue-900 to-blue-950'
    },
    minecraft: {
        name: 'Minecraft',
        primary: 'bg-green-600',
        secondary: 'bg-brown-800',
        accent: 'text-green-500',
        bgGradient: 'from-green-900 via-emerald-900 to-teal-900'
    },
    dark: {
        name: 'Pure Dark',
        primary: 'bg-gray-700',
        secondary: 'bg-black',
        accent: 'text-gray-400',
        bgGradient: 'from-black via-gray-900 to-black'
    }
};

export const ThemeProvider = ({ children }) => {
    const [currentTheme, setCurrentTheme] = useState(() => {
        return localStorage.getItem('chat-theme') || 'default';
    });

    useEffect(() => {
        localStorage.setItem('chat-theme', currentTheme);
    }, [currentTheme]);

    const theme = themes[currentTheme];

    return (
        <ThemeContext.Provider value={{ currentTheme, setCurrentTheme, theme, themes }}>
            {children}
        </ThemeContext.Provider>
    );
};
