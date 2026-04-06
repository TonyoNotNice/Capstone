// frontend/src/components/Navbar.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaGift, FaUser, FaPlus, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-green-600 to-teal-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold">
            <FaGift className="text-3xl" />
            <span>GiftLink</span>
          </Link>
          
          <div className="flex items-center space-x-6">
            <Link to="/listings" className="hover:text-green-200 transition">Browse Items</Link>
            
            {user ? (
              <>
                <Link to="/create-listing" className="flex items-center space-x-1 bg-white text-green-600 px-4 py-2 rounded-lg hover:bg-green-50 transition">
                  <FaPlus />
                  <span>Give Away</span>
                </Link>
                <Link to="/profile" className="flex items-center space-x-1 hover:text-green-200 transition">
                  <FaUser />
                  <span>{user.name}</span>
                </Link>
                <button onClick={handleLogout} className="flex items-center space-x-1 hover:text-green-200 transition">
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-green-200 transition">Login</Link>
                <Link to="/register" className="bg-white text-green-600 px-4 py-2 rounded-lg hover:bg-green-50 transition">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;