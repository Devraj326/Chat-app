import React, { useEffect } from 'react'
import Messages from './Messages'
import MessageInput from './MessageInput'
import {TiMessages} from 'react-icons/ti'
import {IoArrowBackSharp} from 'react-icons/io5'
import useConversation from '../../zustand/useConversation'
import { useAuthContext } from '../../context/AuthContext'
import BackgroundSelector from '../backgroundselector/BackgroundSelector'

const MessageContainer = () => {
    
    const {selectedConversation, setSelectedConversation} = useConversation()

    useEffect(()=>{
      return () => setSelectedConversation(null);
      },[setSelectedConversation]);

  return (
    <div className='w-full md:min-w-[450px] flex flex-col'>
        {!selectedConversation ? (
            <NoChatSelected/>
        ) : (
            <>
            {/* Header */}

            <div className='bg-slate-500 px-4 py-2 mb-2 flex items-center gap-2'>
                {/* Back button for mobile */}
                <button 
                    className='sm:hidden'
                    onClick={() => setSelectedConversation(null)}
                >
                    <IoArrowBackSharp className='w-6 h-6 text-white' />
                </button>
                <span className='label-text'>To:</span>
                <span className='text-gray-900 font-bold flex-1'>{selectedConversation.fullName}</span>
                <BackgroundSelector />
            </div>

            <Messages />
            <MessageInput/>  
        </>
        )}
    </div>
  )
}

export default MessageContainer


const NoChatSelected = () => {
  const {authUser} = useAuthContext();
  return (
    <div className='flex items-center justify-center w-full h-full'>
        <div className='px-4 text-center sm:text-lg md:text-xl text-gray-200 font-semibold flex flex-col items-center gap-2'>
            <p>Welcome 👋 {authUser.fullName} ❄️ </p>
            <p>Select a chat to start messaging</p>
            <TiMessages className='text-3xl md:text-6xl text-center'/>
        </div>
    </div>
  )
}


// STARTER CODE SNIPPET
// import MessageInput from "./MessageInput";
// import Messages from "./Messages";

// const MessageContainer = () => {
// 	return (
// 		<div className='md:min-w-[450px] flex flex-col'>
// 			<>
// 				{/* Header */}
// 				<div className='bg-slate-500 px-4 py-2 mb-2'>
// 					<span className='label-text'>To:</span> <span className='text-gray-900 font-bold'>John doe</span>
// 				</div>

// 				<Messages />
// 				<MessageInput />
// 			</>
// 		</div>
// 	);
// };
// export default MessageContainer;
