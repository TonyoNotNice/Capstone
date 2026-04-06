// frontend/src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaRecycle, FaHandsHelping, FaLeaf, FaArrowRight } from 'react-icons/fa';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Give Items a Second Life</h1>
            <p className="text-xl mb-8">
              Connect with people who want your unwanted items. Reduce waste, save money, and build community.
            </p>
            <Link
              to="/listings"
              className="inline-flex items-center bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition"
            >
              Browse Free Items
              <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">How GiftLink Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <FaHandsHelping className="text-green-600 text-3xl" />
            </div>
            <h3 className="text-xl font-semibold mb-2">1. List Your Items</h3>
            <p className="text-gray-600">Have items you no longer need? List them for free and find them a new home.</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <FaRecycle className="text-green-600 text-3xl" />
            </div>
            <h3 className="text-xl font-semibold mb-2">2. Find Treasures</h3>
            <p className="text-gray-600">Browse items near you. Discover everything from furniture to electronics.</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <FaLeaf className="text-green-600 text-3xl" />
            </div>
            <h3 className="text-xl font-semibold mb-2">3. Reduce Waste</h3>
            <p className="text-gray-600">Keep items out of landfills. Every gift makes a difference for our planet.</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Start Giving?</h2>
          <p className="text-xl text-gray-600 mb-8">Join our community of givers and recyclers today!</p>
          <Link
            to="/register"
            className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Sign Up for Free
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;