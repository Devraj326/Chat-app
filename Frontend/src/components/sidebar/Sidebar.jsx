import React from 'react'
import SearchInput from './SearchInput'
import Conversations from './Conversations'
import LogoutButton from './LogoutButton'
import NotificationPermissionBanner from '../notifications/NotificationPermissionBanner'
import { useAuthContext } from '../../context/AuthContext'

// Profile avatar with status overlay
const ProfileAvatarWithStatus = () => {
  const { authUser } = useAuthContext();
  // Use status from authUser.gamingStatus or fallback
  const status = authUser?.gamingStatus?.status || 'online';
  const statusColors = {
    online: 'bg-green-500',
    away: 'bg-yellow-500',
    dnd: 'bg-red-500',
    playing: 'bg-blue-500',
    offline: 'bg-gray-500',
  };
  return (
    <div className='flex flex-col items-center mb-4'>
      <div className='relative w-16 h-16'>
        <img
          src={authUser?.profilePic || '/default-avatar.png'}
          alt='Profile Avatar'
          className='w-16 h-16 rounded-full object-cover border-2 border-gray-700'
        />
        <span
          className={`absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-gray-900 ${statusColors[status]}`}
          title={status.charAt(0).toUpperCase() + status.slice(1)}
        />
      </div>
    </div>
  );
};
import { IoSettingsSharp } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'

const Sidebar = () => {
  const navigate = useNavigate();
  
  return (
    <div className='w-full sm:w-auto border-r border-slate-500 p-4 flex flex-col'>
        <NotificationPermissionBanner />
        {/* Profile Avatar with Status */}
        <ProfileAvatarWithStatus />
        <SearchInput/>
        <div className='divider px-3'></div>
         <Conversations/>
        <div className='mt-auto flex gap-2 items-center justify-between'>
          <button
            onClick={() => navigate('/profile')}
            className='text-white hover:bg-gray-700 px-3 py-2 rounded-lg transition-colors text-sm'
          >
            Profile
          </button>
          <div className='flex gap-2'>
            <button
              onClick={() => navigate('/settings')}
              className='text-white hover:bg-gray-700 p-2 rounded-lg transition-colors'
              title='Settings'
            >
              <IoSettingsSharp className='w-6 h-6' />
            </button>
            <LogoutButton />
          </div>
        </div>
    </div>
  )
}

export default Sidebar

// STARTER CODE FOR THIS FILE
// import Conversations from "./Conversations";
// import LogoutButton from "./LogoutButton";
// import SearchInput from "./SearchInput";

// const Sidebar = () => {
// 	return (
// 		<div className='border-r border-slate-500 p-4 flex flex-col'>
// 			<SearchInput />
// 			<div className='divider px-3'></div>
// 			<Conversations />
// 			<LogoutButton />
// 		</div>
// 	);
// };
// export default Sidebar;
