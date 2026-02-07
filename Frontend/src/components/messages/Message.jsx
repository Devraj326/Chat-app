import { useState } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { extractTime } from "../../utils/extractTime";
import useConversation from "../../zustand/useConversation";
import ReactionPicker from "./ReactionPicker";

const Message = ({ message }) => {
	const { authUser } = useAuthContext();
	const { selectedConversation, messages, setMessages } = useConversation();
	const fromMe = message.senderId === authUser._id;
	const formattedTime = extractTime(message.createdAt);
	const chatClassName = fromMe ? "chat-end" : "chat-start";
	const profilePic = fromMe ? authUser.profilePic : selectedConversation?.profilePic;
	const bubbleBgColor = fromMe ? "bg-blue-500" : "";
	const shakeClass = message.shouldShake ? "shake" : "";

	// Check if message is a GIF
	const isGif = message.message.startsWith('[GIF]');
	const gifUrl = isGif ? message.message.substring(6).trim() : null;
	const displayMessage = isGif ? '' : message.message;

	// Get user's existing reaction if any
	const myReaction = message.reactions?.find(r => r.userId === authUser._id)?.emoji;

	// Group reactions by emoji
	const groupedReactions = message.reactions?.reduce((acc, reaction) => {
		if (!acc[reaction.emoji]) {
			acc[reaction.emoji] = [];
		}
		acc[reaction.emoji].push(reaction.userId);
		return acc;
	}, {});

	const handleReact = async (emoji) => {
		try {
			const API_URL = import.meta.env.VITE_API_URL || '';
			const res = await fetch(`${API_URL}/api/messages/reaction/${message._id}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				credentials: 'include',
				body: JSON.stringify({ emoji })
			});

			const data = await res.json();
			if (data.error) throw new Error(data.error);

			// Update the message in the local state (support both {reactions} and full message)
			if (data.reactions) {
				// If backend returns only reactions array
				setMessages(messages => messages.map(msg => 
					msg._id === message._id ? { ...msg, reactions: data.reactions } : msg
				));
			} else {
				// If backend returns full updated message
				setMessages(messages => messages.map(msg => 
					msg._id === message._id ? data : msg
				));
			}
		} catch (error) {
			console.error('Failed to add reaction:', error);
		}
	};

	return (
		<div className={`chat ${chatClassName} group`}>
			<div className='chat-image avatar'>
				<div className='w-10 rounded-full'>
					<img alt='User avatar' src={profilePic} />
				</div>
			</div>
			<div className='flex flex-col'>
				<div className={`chat-bubble text-white ${bubbleBgColor} ${shakeClass} pb-2 break-words max-w-xs sm:max-w-md relative ${isGif ? 'p-1' : ''}`}>
					{isGif ? (
						<img 
							src={gifUrl} 
							alt='GIF' 
							className='rounded-lg max-w-full'
							style={{ maxHeight: '200px' }}
						/>
					) : (
						<span className="whitespace-pre-line break-words text-base emoji-message" style={{ wordBreak: 'break-word', lineHeight: 1.4 }}>
						  {displayMessage}
						</span>
					)}
					<div className='absolute -top-2 right-0 opacity-0 group-hover:opacity-100 transition-opacity'>
						<ReactionPicker onReact={handleReact} existingReaction={myReaction} />
					</div>
				</div>
				
				{/* Display Reactions */}
				{groupedReactions && Object.keys(groupedReactions).length > 0 && (
					<div className='flex flex-wrap gap-1 mt-1 max-w-xs sm:max-w-md'>
						{Object.entries(groupedReactions).map(([emoji, userIds]) => (
							<button
								key={emoji}
								onClick={() => handleReact(emoji)}
								className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs transition-colors ${
									userIds.includes(authUser._id)
										? 'bg-blue-600 text-white'
										: 'bg-gray-700 text-gray-300 hover:bg-gray-600'
								}`}
								title={`${userIds.length} reaction${userIds.length > 1 ? 's' : ''}`}
							>
								<span className="text-xl align-middle">{emoji}</span>
								<span className='font-semibold'>{userIds.length}</span>
							</button>
						))}
					</div>
				)}
				
				<div className='chat-footer opacity-50 text-xs flex gap-1 items-center'>{formattedTime}</div>
			</div>
		</div>
	);
};
export default Message;