import { useState } from 'react';
import { IoClose, IoSearch } from 'react-icons/io5';

const GifPicker = ({ onSelectGif }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [gifs, setGifs] = useState([]);
    const [loading, setLoading] = useState(false);

    // Popular gaming-related GIF searches
    const trendingSearches = ['gaming', 'win', 'gg', 'rage quit', 'epic', 'noob', 'pro gamer', 'victory'];

    const searchGifs = async (query) => {
        if (!query.trim()) return;
        
        setLoading(true);
        try {
            // Using Tenor API (free, no API key needed for basic usage)
            const response = await fetch(
                `https://g.tenor.com/v1/search?q=${encodeURIComponent(query)}&key=LIVDSRZULELA&limit=20`
            );
            const data = await response.json();
            setGifs(data.results || []);
        } catch (error) {
            console.error('Failed to fetch GIFs:', error);
            // Fallback to static GIFs if API fails
            setGifs([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        searchGifs(searchTerm);
    };

    const handleSelectGif = (gifUrl) => {
        onSelectGif(gifUrl);
        setIsOpen(false);
        setSearchTerm('');
        setGifs([]);
    };

    return (
        <div className='relative'>
            <button
                type='button'
                onClick={() => setIsOpen(!isOpen)}
                className='text-gray-400 hover:text-white transition-colors'
                title='Send GIF'
            >
                GIF
            </button>

            {isOpen && (
                <>
                    <div 
                        className='fixed inset-0 z-40 bg-black bg-opacity-50' 
                        onClick={() => setIsOpen(false)}
                    ></div>
                    <div className='absolute bottom-full mb-2 left-0 z-50 bg-gray-800 border border-gray-700 rounded-lg shadow-xl w-80 sm:w-96'>
                        {/* Header */}
                        <div className='flex items-center justify-between p-3 border-b border-gray-700'>
                            <h3 className='text-white font-bold'>Choose a GIF</h3>
                            <button
                                onClick={() => setIsOpen(false)}
                                className='text-gray-400 hover:text-white'
                            >
                                <IoClose className='w-5 h-5' />
                            </button>
                        </div>

                        {/* Search */}
                        <form onSubmit={handleSearch} className='p-3 border-b border-gray-700'>
                            <div className='relative'>
                                <input
                                    type='text'
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder='Search GIFs...'
                                    className='w-full p-2 pl-10 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none text-sm'
                                />
                                <IoSearch className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4' />
                            </div>
                        </form>

                        {/* Trending Searches */}
                        {gifs.length === 0 && !loading && (
                            <div className='p-3'>
                                <p className='text-gray-400 text-xs mb-2'>Trending</p>
                                <div className='flex flex-wrap gap-2'>
                                    {trendingSearches.map(term => (
                                        <button
                                            key={term}
                                            onClick={() => {
                                                setSearchTerm(term);
                                                searchGifs(term);
                                            }}
                                            className='bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded-full text-xs transition-colors'
                                        >
                                            {term}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* GIF Grid */}
                        <div className='max-h-96 overflow-y-auto p-3'>
                            {loading ? (
                                <div className='flex justify-center py-8'>
                                    <div className='loading loading-spinner text-blue-500'></div>
                                </div>
                            ) : (
                                <div className='grid grid-cols-2 gap-2'>
                                    {gifs.map((gif, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleSelectGif(gif.media[0].gif.url)}
                                            className='relative overflow-hidden rounded-lg hover:opacity-75 transition-opacity aspect-square'
                                        >
                                            <img
                                                src={gif.media[0].tinygif.url}
                                                alt={gif.content_description}
                                                className='w-full h-full object-cover'
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                            {!loading && gifs.length === 0 && searchTerm && (
                                <p className='text-gray-400 text-center py-8'>No GIFs found</p>
                            )}
                        </div>

                        <div className='p-2 border-t border-gray-700 text-center'>
                            <p className='text-xs text-gray-500'>Powered by Tenor</p>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default GifPicker;
