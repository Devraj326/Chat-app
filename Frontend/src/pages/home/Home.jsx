import MessageContainer from "../../components/messages/MessageContainer";
import Sidebar from "../../components/sidebar/Sidebar";
import useConversation from "../../zustand/useConversation";
import useDocumentTitle from "../../hooks/useDocumentTitle";
import usePageVisibility from "../../hooks/usePageVisibility";

const Home = () => {
	const { selectedConversation } = useConversation();
	
	// Update document title with unread count
	useDocumentTitle();
	
	// Handle page visibility changes
	usePageVisibility();

		return (
			<div className='flex h-screen w-screen min-h-screen min-w-0 overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800'>
				{/* Sidebar: always visible on md+, toggle on mobile */}
				<div className={`h-full ${selectedConversation ? 'hidden sm:flex' : 'flex'} w-full sm:w-[350px] max-w-full sm:max-w-[350px] z-20 bg-gray-900/80 backdrop-blur-md border-r border-gray-800 transition-all duration-300`}>
					<Sidebar />
				</div>
				{/* Message Container: always visible on md+, toggle on mobile */}
				<div className={`h-full flex-1 w-full max-w-full ${selectedConversation ? 'flex' : 'hidden sm:flex'} transition-all duration-300`}>
					<MessageContainer />
				</div>
			</div>
		);
};
export default Home;
