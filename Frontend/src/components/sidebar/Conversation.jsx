import React from 'react'
import useConversation from '../../zustand/useConversation';
import { useSocketContext } from '../../context/SocketContext';

const Conversation = ({conversation, lastIdx,emoji}) => {

    const {selectedConversation, setSelectedConversation, unreadMessages} = useConversation();

    const isSelected = selectedConversation?._id === conversation._id;
    const {onlineUsers} = useSocketContext();
    const isOnline = onlineUsers.includes(conversation._id);
    const unreadCount = unreadMessages[conversation._id] || 0;

  return (
    <>
        <div className={`flex gap-2 item-center hover:bg-sky-500 rounded p-2 py-2 cursor-pointer transition-colors
                ${isSelected ? "bg-sky-500" : ""}
            `}
                onClick={() => setSelectedConversation(conversation)}
            >
            <div className={`avatar ${isOnline ? "online" : ""}`} >
                <div className='w-10 sm:w-12 rounded-full relative'>
                    <img src={conversation.profilePic}
                    alt="user avatar" />
                    {unreadCount > 0 && !isSelected && (
                        <div className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold'>
                            {unreadCount > 9 ? '9+' : unreadCount}
                        </div>
                    )}
                </div>
            </div>

            <div className='flex fle-col flex-1'>
                <div className='flex gap-2 sm:gap-3 justify-between items-center'>
                    <p className={`text-gray-200 text-sm sm:text-base truncate ${unreadCount > 0 && !isSelected ? 'font-bold' : 'font-normal'}`}>
                        {conversation.fullName}
                    </p>
                    <span className='text-lg sm:text-xl flex-shrink-0'>{emoji}</span>
                </div>
            </div>
        </div>
        <div className='divider my-0 py-0 h-1' />

        {!lastIdx && <div className='divider my-0 py-0 h-1' />}
    </>
  )
}

export default Conversation

// STARTER CODE SNIPPET
// const Conversation = () => {
// 	return (
// 		<>
// 			<div className='flex gap-2 items-center hover:bg-sky-500 rounded p-2 py-1 cursor-pointer'>
// 				<div className='avatar online'>
// 					<div className='w-12 rounded-full'>
// 						<img
// 							src='https://cdn0.iconfinder.com/data/icons/communication-line-10/24/account_profile_user_contact_person_avatar_placeholder-512.png'
// 							alt='user avatar'
// 						/>
// 					</div>
// 				</div>

// 				<div className='flex flex-col flex-1'>
// 					<div className='flex gap-3 justify-between'>
// 						<p className='font-bold text-gray-200'>John Doe</p>
// 						<span className='text-xl'>🎃</span>
// 					</div>
// 				</div>
// 			</div>

// 			<div className='divider my-0 py-0 h-1' />
// 		</>
// 	);
// };
// export default Conversation;
