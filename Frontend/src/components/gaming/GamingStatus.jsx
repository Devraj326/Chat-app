import React, { useState } from 'react';
import { useAuthContext } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const GamingStatus = () => {
    const { authUser, setAuthUser } = useAuthContext();
    const [isOpen, setIsOpen] = useState(false);
    const [status, setStatus] = useState(authUser?.gamingStatus?.status || 'online');
    const [currentGame, setCurrentGame] = useState(authUser?.gamingStatus?.currentGame || '');
    const [customStatus, setCustomStatus] = useState(authUser?.gamingStatus?.customStatus || '');

    const statusOptions = [
        { value: 'online', label: 'Online', color: 'bg-green-500', emoji: '🟢' },
        { value: 'away', label: 'Away', color: 'bg-yellow-500', emoji: '🟡' },
        { value: 'dnd', label: 'Do Not Disturb', color: 'bg-red-500', emoji: '🔴' },
        { value: 'playing', label: 'Playing', color: 'bg-blue-500', emoji: '🎮' },
        { value: 'offline', label: 'Invisible', color: 'bg-gray-500', emoji: '⚫' }
    ];

    const handleUpdateStatus = async () => {
        try {
            const API_URL = import.meta.env.VITE_API_URL || '';
            const res = await fetch(`${API_URL}/api/users/gaming-status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    status,
                    currentGame,
                    customStatus
                })
            });

            const data = await res.json();
            if (data.error) throw new Error(data.error);

            const updatedUser = { ...authUser, gamingStatus: data.gamingStatus };
            setAuthUser(updatedUser);
            localStorage.setItem('chat-user', JSON.stringify(updatedUser));
            
            toast.success('Status updated!');
            setIsOpen(false);
        } catch (error) {
            toast.error(error.message);
        }
    };

    const currentStatusOption = statusOptions.find(opt => opt.value === (authUser?.gamingStatus?.status || 'online'));

    return (
        <div className='relative'>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className='flex items-center gap-2 px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-white text-sm'
            >
                <span className={`w-3 h-3 rounded-full ${currentStatusOption?.color}`}></span>
                <span className='hidden sm:inline'>{currentStatusOption?.label}</span>
                {authUser?.gamingStatus?.currentGame && (
                    <span className='text-gray-400 text-xs hidden md:inline'>
                        • {authUser.gamingStatus.currentGame}
                    </span>
                )}
            </button>

            {isOpen && (
                <>
                    <div 
                        className='fixed inset-0 z-40' 
                        onClick={() => setIsOpen(false)}
                    ></div>
                    <div className='absolute bottom-full mb-2 left-0 z-50 bg-gray-800 border border-gray-700 rounded-lg p-4 w-80 shadow-xl'>
                        <h3 className='text-white font-bold mb-3'>Set Gaming Status</h3>
                        
                        {/* Status Selection */}
                        <div className='space-y-2 mb-4'>
                            <label className='text-gray-400 text-sm'>Status</label>
                            <div className='space-y-1'>
                                {statusOptions.map(opt => (
                                    <button
                                        key={opt.value}
                                        onClick={() => setStatus(opt.value)}
                                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                                            status === opt.value
                                                ? 'bg-blue-600 text-white'
                                                : 'text-gray-300 hover:bg-gray-700'
                                        }`}
                                    >
                                        <span className={`w-3 h-3 rounded-full ${opt.color}`}></span>
                                        <span>{opt.emoji} {opt.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Current Game */}
                        {status === 'playing' && (
                            <div className='mb-4'>
                                <label className='text-gray-400 text-sm block mb-1'>Current Game</label>
                                <input
                                    type='text'
                                    value={currentGame}
                                    onChange={(e) => setCurrentGame(e.target.value)}
                                    placeholder='Valorant, CS:GO, etc...'
                                    className='w-full p-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm'
                                    maxLength='50'
                                />
                            </div>
                        )}

                        {/* Custom Status */}
                        <div className='mb-4'>
                            <label className='text-gray-400 text-sm block mb-1'>Custom Message</label>
                            <input
                                type='text'
                                value={customStatus}
                                onChange={(e) => setCustomStatus(e.target.value)}
                                placeholder='LFG for ranked...'
                                className='w-full p-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm'
                                maxLength='100'
                            />
                        </div>

                        <button
                            onClick={handleUpdateStatus}
                            className='w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition-colors'
                        >
                            Update Status
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default GamingStatus;
