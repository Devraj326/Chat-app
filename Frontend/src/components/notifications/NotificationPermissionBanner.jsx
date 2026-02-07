import React, { useState } from 'react';
import { IoNotifications, IoClose } from 'react-icons/io5';
import useNotification from '../../hooks/useNotification';

const NotificationPermissionBanner = () => {
    const { permission, requestPermission, isSupported } = useNotification();
    const [dismissed, setDismissed] = useState(false);

    if (!isSupported || permission !== 'default' || dismissed) {
        return null;
    }

    return (
        <div className='bg-blue-500 bg-opacity-90 text-white p-3 rounded-lg mb-2 flex items-center justify-between gap-2'>
            <div className='flex items-center gap-2 flex-1'>
                <IoNotifications className='w-5 h-5 flex-shrink-0' />
                <span className='text-xs sm:text-sm'>Enable notifications to stay updated</span>
            </div>
            <div className='flex items-center gap-2'>
                <button
                    onClick={requestPermission}
                    className='bg-white text-blue-500 px-2 sm:px-3 py-1 rounded text-xs sm:text-sm font-semibold hover:bg-gray-100 transition-colors flex-shrink-0'
                >
                    Enable
                </button>
                <button
                    onClick={() => setDismissed(true)}
                    className='hover:bg-blue-600 rounded p-1 transition-colors'
                    aria-label='Dismiss'
                >
                    <IoClose className='w-4 h-4' />
                </button>
            </div>
        </div>
    );
};

export default NotificationPermissionBanner;
