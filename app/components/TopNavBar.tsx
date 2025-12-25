'use client';

import React from 'react';

export default function TopNavBar() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 shadow-md">
      <div className="flex items-center justify-between px-8 py-6">
        {/* Logo/Title */}
        <div
          className="text-5xl font-bold text-orange-600 px-4"
          style={{ fontFamily: "'Cherry Bomb One', sans-serif" }}
        >
          Foodie
        </div>
        {/* Auth Buttons / Profile */}
        <div className="flex items-center gap-5">
          {!isLoggedIn ? (
            <>
              
              <button className="px-6 py-3 text-sm font-semibold text-white bg-orange-400 hover:bg-orange-600 rounded-lg transition border-black-600">
                SignUp/Login
              </button>
            </>
          ) : (
            <div className="flex items-center gap-4 cursor-pointer">
              {/* <img
                src="https://via.placeholder.com/40"
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover hover:ring-2 hover:ring-orange-600"
              /> */}
              <span className="text-sm font-medium text-gray-700">Profile</span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
