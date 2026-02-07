import React, { useState } from 'react';
import { IoClose, IoNotifications, IoChatbubbles, IoShield, IoGameController, IoColorPalette, IoArrowBack } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useSettings } from '../../context/SettingsContext';
import { useAuthContext } from '../../context/AuthContext';

const Settings = () => {
    const navigate = useNavigate();
    const { currentTheme, setCurrentTheme, themes } = useTheme();
    const { settings, updateSetting, resetSettings } = useSettings();
    const { authUser } = useAuthContext();
    const [activeTab, setActiveTab] = useState('appearance');

    const tabs = [
        { id: 'appearance', name: 'Appearance', icon: IoColorPalette },
        { id: 'notifications', name: 'Notifications', icon: IoNotifications },
        { id: 'chat', name: 'Chat', icon: IoChatbubbles },
        { id: 'gaming', name: 'Gaming', icon: IoGameController },
        { id: 'privacy', name: 'Privacy', icon: IoShield }
    ];

    const ToggleSwitch = ({ checked, onChange, label }) => (
        <div className='flex items-center justify-between py-3'>
            <span className='text-gray-200'>{label}</span>
            <label className='relative inline-flex items-center cursor-pointer'>
                <input
                    type='checkbox'
                    checked={checked}
                    onChange={onChange}
                    className='sr-only peer'
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
        </div>
    );

    const SelectOption = ({ value, onChange, options, label }) => (
        <div className='flex items-center justify-between py-3'>
            <span className='text-gray-200'>{label}</span>
            <select
                value={value}
                onChange={onChange}
                className='bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none'
            >
                {options.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
        </div>
    );

    return (
        <div className='flex flex-col h-screen w-full max-w-6xl mx-auto bg-gray-900 bg-opacity-90 rounded-lg overflow-hidden'>
            {/* Header */}
            <div className='bg-gradient-to-r from-blue-600 to-purple-600 p-4 flex items-center gap-4'>
                <button
                    onClick={() => navigate('/')}
                    className='text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors'
                >
                    <IoArrowBack className='w-6 h-6' />
                </button>
                <h1 className='text-2xl font-bold text-white flex-1'>Settings</h1>
                <button
                    onClick={resetSettings}
                    className='bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-lg text-sm transition-colors'
                >
                    Reset All
                </button>
            </div>

            <div className='flex flex-1 overflow-hidden'>
                {/* Sidebar */}
                <div className='w-64 bg-gray-800 border-r border-gray-700 overflow-y-auto'>
                    <div className='p-4'>
                        <div className='flex items-center gap-3 mb-6'>
                            <img
                                src={authUser?.profilePic}
                                alt='Profile'
                                className='w-12 h-12 rounded-full'
                            />
                            <div>
                                <p className='text-white font-semibold'>{authUser?.fullName}</p>
                                <p className='text-gray-400 text-sm'>@{authUser?.username}</p>
                            </div>
                        </div>
                        
                        <nav className='space-y-1'>
                            {tabs.map(tab => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                                            activeTab === tab.id
                                                ? 'bg-blue-600 text-white'
                                                : 'text-gray-300 hover:bg-gray-700'
                                        }`}
                                    >
                                        <Icon className='w-5 h-5' />
                                        <span>{tab.name}</span>
                                    </button>
                                );
                            })}
                        </nav>
                    </div>
                </div>

                {/* Content */}
                <div className='flex-1 overflow-y-auto p-6'>
                    {/* Appearance Settings */}
                    {activeTab === 'appearance' && (
                        <div className='space-y-6'>
                            <div>
                                <h2 className='text-xl font-bold text-white mb-4'>Theme</h2>
                                <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
                                    {Object.entries(themes).map(([key, theme]) => (
                                        <button
                                            key={key}
                                            onClick={() => setCurrentTheme(key)}
                                            className={`p-4 rounded-lg border-2 transition-all ${
                                                currentTheme === key
                                                    ? 'border-blue-500 bg-blue-500 bg-opacity-20'
                                                    : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                                            }`}
                                        >
                                            <div className={`h-16 rounded mb-2 bg-gradient-to-br ${theme.bgGradient}`}></div>
                                            <p className='text-white font-semibold text-center'>{theme.name}</p>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className='border-t border-gray-700 pt-6'>
                                <h3 className='text-lg font-semibold text-white mb-4'>Display</h3>
                                <SelectOption
                                    label='Font Size'
                                    value={settings.appearance.fontSize}
                                    onChange={(e) => updateSetting('appearance', 'fontSize', e.target.value)}
                                    options={[
                                        { value: 'small', label: 'Small' },
                                        { value: 'medium', label: 'Medium' },
                                        { value: 'large', label: 'Large' }
                                    ]}
                                />
                                <SelectOption
                                    label='Message Spacing'
                                    value={settings.appearance.messageSpacing}
                                    onChange={(e) => updateSetting('appearance', 'messageSpacing', e.target.value)}
                                    options={[
                                        { value: 'compact', label: 'Compact' },
                                        { value: 'comfortable', label: 'Comfortable' },
                                        { value: 'spacious', label: 'Spacious' }
                                    ]}
                                />
                                <ToggleSwitch
                                    label='Compact Mode'
                                    checked={settings.appearance.compactMode}
                                    onChange={(e) => updateSetting('appearance', 'compactMode', e.target.checked)}
                                />
                            </div>
                        </div>
                    )}

                    {/* Notification Settings */}
                    {activeTab === 'notifications' && (
                        <div className='space-y-4'>
                            <h2 className='text-xl font-bold text-white mb-4'>Notifications</h2>
                            <ToggleSwitch
                                label='Sound Notifications'
                                checked={settings.notifications.sound}
                                onChange={(e) => updateSetting('notifications', 'sound', e.target.checked)}
                            />
                            <ToggleSwitch
                                label='Desktop Notifications'
                                checked={settings.notifications.desktop}
                                onChange={(e) => updateSetting('notifications', 'desktop', e.target.checked)}
                            />
                            <ToggleSwitch
                                label='Message Preview in Notifications'
                                checked={settings.notifications.messagePreview}
                                onChange={(e) => updateSetting('notifications', 'messagePreview', e.target.checked)}
                            />
                            <ToggleSwitch
                                label='Vibration (Mobile)'
                                checked={settings.notifications.vibration}
                                onChange={(e) => updateSetting('notifications', 'vibration', e.target.checked)}
                            />
                        </div>
                    )}

                    {/* Chat Settings */}
                    {activeTab === 'chat' && (
                        <div className='space-y-4'>
                            <h2 className='text-xl font-bold text-white mb-4'>Chat Preferences</h2>
                            <ToggleSwitch
                                label='Press Enter to Send'
                                checked={settings.chat.enterToSend}
                                onChange={(e) => updateSetting('chat', 'enterToSend', e.target.checked)}
                            />
                            <ToggleSwitch
                                label='Show Timestamps'
                                checked={settings.chat.showTimestamps}
                                onChange={(e) => updateSetting('chat', 'showTimestamps', e.target.checked)}
                            />
                            <ToggleSwitch
                                label='Show Online Status'
                                checked={settings.chat.showOnlineStatus}
                                onChange={(e) => updateSetting('chat', 'showOnlineStatus', e.target.checked)}
                            />
                            <ToggleSwitch
                                label='Group Messages'
                                checked={settings.chat.messageGrouping}
                                onChange={(e) => updateSetting('chat', 'messageGrouping', e.target.checked)}
                            />
                            <SelectOption
                                label='Emoji Size'
                                value={settings.chat.emojiSize}
                                onChange={(e) => updateSetting('chat', 'emojiSize', e.target.value)}
                                options={[
                                    { value: 'small', label: 'Small' },
                                    { value: 'medium', label: 'Medium' },
                                    { value: 'large', label: 'Large' }
                                ]}
                            />
                        </div>
                    )}

                    {/* Gaming Settings */}
                    {activeTab === 'gaming' && (
                        <div className='space-y-4'>
                            <h2 className='text-xl font-bold text-white mb-4'>Gaming Features</h2>
                            <ToggleSwitch
                                label='Show Current Game'
                                checked={settings.gaming.showCurrentGame}
                                onChange={(e) => updateSetting('gaming', 'showCurrentGame', e.target.checked)}
                            />
                            <ToggleSwitch
                                label='Auto-update Gaming Status'
                                checked={settings.gaming.autoStatus}
                                onChange={(e) => updateSetting('gaming', 'autoStatus', e.target.checked)}
                            />
                            <ToggleSwitch
                                label='Rich Presence (Show game details)'
                                checked={settings.gaming.richPresence}
                                onChange={(e) => updateSetting('gaming', 'richPresence', e.target.checked)}
                            />
                            <div className='border-t border-gray-700 pt-4 mt-6'>
                                <h3 className='text-lg font-semibold text-white mb-4'>Gaming Profiles</h3>
                                <p className='text-gray-400 text-sm mb-4'>Link your gaming accounts to show on your profile</p>
                                <button
                                    onClick={() => navigate('/profile')}
                                    className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors'
                                >
                                    Manage Gaming Profiles
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Privacy Settings */}
                    {activeTab === 'privacy' && (
                        <div className='space-y-4'>
                            <h2 className='text-xl font-bold text-white mb-4'>Privacy & Security</h2>
                            <ToggleSwitch
                                label='Read Receipts'
                                checked={settings.privacy.readReceipts}
                                onChange={(e) => updateSetting('privacy', 'readReceipts', e.target.checked)}
                            />
                            <ToggleSwitch
                                label='Typing Indicator'
                                checked={settings.privacy.typingIndicator}
                                onChange={(e) => updateSetting('privacy', 'typingIndicator', e.target.checked)}
                            />
                            <ToggleSwitch
                                label='Show Last Seen'
                                checked={settings.privacy.lastSeen}
                                onChange={(e) => updateSetting('privacy', 'lastSeen', e.target.checked)}
                            />
                            <SelectOption
                                label='Profile Visibility'
                                value={settings.privacy.profileVisibility}
                                onChange={(e) => updateSetting('privacy', 'profileVisibility', e.target.value)}
                                options={[
                                    { value: 'everyone', label: 'Everyone' },
                                    { value: 'contacts', label: 'Contacts Only' },
                                    { value: 'nobody', label: 'Nobody' }
                                ]}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
