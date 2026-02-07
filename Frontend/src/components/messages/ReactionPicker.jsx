import React, { useState } from 'react';

const ReactionPicker = ({ onReact, existingReaction }) => {
    const [isOpen, setIsOpen] = useState(false);

    const commonEmojis = ['👍', '❤️', '😂', '😮', '😢', '😡', '🎮', '🔥', '💯', '🎯', '⚡', '💀'];

    const handleReact = (emoji) => {
        onReact(emoji);
        setIsOpen(false);
    };

    return (
        <div className='relative'>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className='opacity-0 group-hover:opacity-100 transition-opacity bg-gray-700 hover:bg-gray-600 p-1 rounded text-xs'
                title='React'
            >
                😊
            </button>

            {isOpen && (
                <>
                    <div 
                        className='fixed inset-0 z-40' 
                        onClick={() => setIsOpen(false)}
                    ></div>
                    <div className='absolute bottom-full mb-2 left-0 z-50 bg-gray-800 border border-gray-700 rounded-lg p-4 shadow-xl min-w-[280px] sm:min-w-[340px]'>
                        <div className='grid grid-cols-6 gap-2'>
                            {commonEmojis.map(emoji => (
                                <button
                                    key={emoji}
                                    onClick={() => handleReact(emoji)}
                                    className={`text-3xl hover:bg-gray-700 p-2 rounded transition-colors ${
                                        existingReaction === emoji ? 'bg-blue-600' : ''
                                    }`}
                                    title={emoji}
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default ReactionPicker;
