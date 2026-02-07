import React, { useState } from 'react';
import { useAuthContext } from '../../context/AuthContext';
import { IoArrowBack, IoGameController, IoLogoSteam, IoLogoXbox, IoLogoPlaystation } from 'react-icons/io5';
import { SiDiscord, SiEpicgames, SiRiotgames, SiBattledotnet } from 'react-icons/si';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Profile = () => {
  const { authUser, setAuthUser } = useAuthContext();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    bio: authUser?.bio || '',
    steam: authUser?.gamingProfiles?.steam || '',
    discord: authUser?.gamingProfiles?.discord || '',
    epicGames: authUser?.gamingProfiles?.epicGames || '',
    xbox: authUser?.gamingProfiles?.xbox || '',
    psn: authUser?.gamingProfiles?.psn || '',
    riot: authUser?.gamingProfiles?.riot || '',
    battlenet: authUser?.gamingProfiles?.battlenet || '',
    favoriteGames: authUser?.favoriteGames?.join(', ') || ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const API_URL = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${API_URL}/api/users/gaming-profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          ...formData,
          favoriteGames: formData.favoriteGames.split(',').map(g => g.trim()).filter(g => g)
        })
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      // Update local auth user
      const updatedUser = { ...authUser, ...data };
      setAuthUser(updatedUser);
      localStorage.setItem('chat-user', JSON.stringify(updatedUser));
      
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const gamingPlatforms = [
    { name: 'Steam', icon: IoLogoSteam, key: 'steam', color: 'text-blue-400' },
    { name: 'Discord', icon: SiDiscord, key: 'discord', color: 'text-indigo-400' },
    { name: 'Epic Games', icon: SiEpicgames, key: 'epicGames', color: 'text-white' },
    { name: 'Xbox', icon: IoLogoXbox, key: 'xbox', color: 'text-green-400' },
    { name: 'PlayStation', icon: IoLogoPlaystation, key: 'psn', color: 'text-blue-500' },
    { name: 'Riot', icon: SiRiotgames, key: 'riot', color: 'text-red-500' },
    { name: 'Battle.net', icon: SiBattledotnet, key: 'battlenet', color: 'text-blue-300' }
  ];

  if (!authUser) {
    return <div>Loading...</div>;
  }

  return (
    <div className='flex flex-col h-screen w-full max-w-4xl mx-auto bg-gray-900 bg-opacity-90 rounded-lg overflow-hidden'>
      {/* Header */}
      <div className='bg-gradient-to-r from-purple-600 to-blue-600 p-4 flex items-center gap-4'>
        <button
          onClick={() => navigate('/')}
          className='text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors'
        >
          <IoArrowBack className='w-6 h-6' />
        </button>
        <h1 className='text-2xl font-bold text-white flex-1'>Gaming Profile</h1>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className='bg-white hover:bg-gray-100 text-purple-600 px-4 py-2 rounded-lg font-semibold transition-colors'
          >
            Edit Profile
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(false)}
            className='bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-lg transition-colors'
          >
            Cancel
          </button>
        )}
      </div>

      <div className='flex-1 overflow-y-auto p-6'>
        {/* Profile Header */}
        <div className='flex flex-col sm:flex-row items-center gap-6 mb-8'>
          <div className='w-32 h-32 rounded-full overflow-hidden border-4 border-purple-500'>
            <img src={authUser.profilePic || '/default-avatar.png'} alt='Profile Avatar' className='w-full h-full object-cover' />
          </div>
          <div className='text-center sm:text-left flex-1'>
            <h2 className='text-3xl font-bold text-white'>{authUser.fullName}</h2>
            <p className='text-lg text-gray-400'>@{authUser.username}</p>
            {isEditing ? (
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder='Write a gaming bio...'
                className='w-full mt-2 p-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-purple-500 focus:outline-none'
                rows='2'
                maxLength='200'
              />
            ) : (
              <p className='text-gray-300 mt-2'>{authUser.bio || 'No bio yet'}</p>
            )}
          </div>
        </div>

        {/* Favorite Games */}
        <div className='mb-8'>
          <h3 className='text-xl font-bold text-white mb-4 flex items-center gap-2'>
            <IoGameController className='w-6 h-6' />
            Favorite Games
          </h3>
          {isEditing ? (
            <input
              type='text'
              value={formData.favoriteGames}
              onChange={(e) => setFormData({ ...formData, favoriteGames: e.target.value })}
              placeholder='Valorant, CS:GO, Fortnite (comma separated)'
              className='w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-purple-500 focus:outline-none'
            />
          ) : (
            <div className='flex flex-wrap gap-2'>
              {authUser.favoriteGames && authUser.favoriteGames.length > 0 ? (
                authUser.favoriteGames.map((game, idx) => (
                  <span key={idx} className='bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold'>
                    {game}
                  </span>
                ))
              ) : (
                <p className='text-gray-400'>No favorite games added</p>
              )}
            </div>
          )}
        </div>

        {/* Gaming Platforms */}
        <div>
          <h3 className='text-xl font-bold text-white mb-4'>Gaming Platforms</h3>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            {gamingPlatforms.map((platform) => {
              const Icon = platform.icon;
              return (
                <div key={platform.key} className='bg-gray-800 rounded-lg p-4'>
                  <div className='flex items-center gap-3 mb-2'>
                    <Icon className={`w-6 h-6 ${platform.color}`} />
                    <span className='text-white font-semibold'>{platform.name}</span>
                  </div>
                  {isEditing ? (
                    <input
                      type='text'
                      value={formData[platform.key]}
                      onChange={(e) => setFormData({ ...formData, [platform.key]: e.target.value })}
                      placeholder={`Enter ${platform.name} ID`}
                      className='w-full p-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-purple-500 focus:outline-none'
                    />
                  ) : (
                    <p className='text-gray-300'>
                      {authUser.gamingProfiles?.[platform.key] || 'Not linked'}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Save Button */}
        {isEditing && (
          <div className='mt-8'>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className='w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-bold transition-all disabled:opacity-50'
            >
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;