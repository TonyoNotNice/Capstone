// frontend/src/pages/Profile.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { FaUser, FaMapMarkerAlt, FaEnvelope, FaPhone, FaEdit } from 'react-icons/fa';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [listings, setListings] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    bio: '',
    phoneNumber: '',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        location: user.location || '',
        bio: user.bio || '',
        phoneNumber: user.phoneNumber || '',
      });
      fetchUserListings();
    }
  }, [user]);

  const fetchUserListings = async () => {
    try {
      const res = await axios.get('/api/listings/user/my-listings');
      setListings(res.data);
    } catch (err) {
      console.error('Error fetching listings:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await updateProfile(formData);
    if (result.success) {
      setIsEditing(false);
    } else {
      alert(result.error);
    }
  };

  const handleDeleteListing = async (listingId) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await axios.delete(`/api/listings/${listingId}`);
        setListings(listings.filter(l => l._id !== listingId));
      } catch (err) {
        console.error('Error deleting listing:', err);
      }
    }
  };

  if (!user) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-2 text-green-600 hover:text-green-700"
            >
              <FaEdit />
              <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
            </button>
          </div>

          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
              >
                Save Changes
              </button>
            </form>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center">
                <FaUser className="text-gray-500 mr-3" />
                <span className="font-semibold mr-2">Name:</span>
                <span>{user.name}</span>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="text-gray-500 mr-3" />
                <span className="font-semibold mr-2">Email:</span>
                <span>{user.email}</span>
              </div>
              {user.location && (
                <div className="flex items-center">
                  <FaMapMarkerAlt className="text-gray-500 mr-3" />
                  <span className="font-semibold mr-2">Location:</span>
                  <span>{user.location}</span>
                </div>
              )}
              {user.phoneNumber && (
                <div className="flex items-center">
                  <FaPhone className="text-gray-500 mr-3" />
                  <span className="font-semibold mr-2">Phone:</span>
                  <span>{user.phoneNumber}</span>
                </div>
              )}
              {user.bio && (
                <div>
                  <span className="font-semibold">Bio:</span>
                  <p className="mt-1 text-gray-600">{user.bio}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* My Listings */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">My Listings</h2>
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            </div>
          ) : listings.length === 0 ? (
            <p className="text-gray-500 text-center py-8">You haven't listed any items yet.</p>
          ) : (
            <div className="space-y-4">
              {listings.map(listing => (
                <div key={listing._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-gray-800">{listing.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">{listing.description.substring(0, 100)}...</p>
                      <div className="flex gap-4 mt-2">
                        <span className="text-sm text-gray-500">Category: {listing.category}</span>
                        <span className="text-sm text-gray-500">Condition: {listing.condition}</span>
                        <span className="text-sm text-gray-500">Location: {listing.location}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteListing(listing._id)}
                      className="text-red-600 hover:text-red-700 ml-4"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;