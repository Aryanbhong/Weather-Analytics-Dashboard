


import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LogIn, LogOut } from 'lucide-react';
import { loginUser, logoutUser } from '../store/slices/authSlice';

const GOOGLE_CLIENT_ID = "823772580095-plj6d4se2c0ub4oiq4cmj407bsaajrpl.apps.googleusercontent.com";

const AuthButton = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector(state => state.auth);

  useEffect(() => {
    if (!window.google) return;

    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: handleCallbackResponse,
    });

    window.google.accounts.id.renderButton(
      document.getElementById("googleSignInDiv"),
      { theme: "outline", size: "large" }
    );
  }, []);

  const handleCallbackResponse = (response) => {
    const token = response.credential;
    const decoded = parseJwt(token); // decode Google JWT
    dispatch(loginUser({
      name: decoded.name,
      email: decoded.email,
      avatar: decoded.picture
    }));
  };

  const parseJwt = (token) => {
    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
      return null;
    }
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    window.google.accounts.id.disableAutoSelect();
  };

  return (
    <div>
      {isAuthenticated ? (
  <div className="flex flex-col items-center gap-3 text-white">
    <div className="flex items-center gap-3">
      <img
        src={user.avatar}
        alt="avatar"
        className="w-10 h-10 rounded-full border border-white"
      />
      <div className="text-left">
        <div className="font-semibold">{user.name}</div>
        <div className="text-sm opacity-80">{user.email}</div>
      </div>
      <button
        onClick={handleLogout}
        className="bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg flex items-center gap-2 transition-colors"
      >
        <LogOut size={18} />
        Logout
      </button>
    </div>

    <div className="mt-2 text-sm bg-white/10 px-3 py-1 rounded-lg">
      🎉 Welcome back, <span className="font-bold">{user.name.split(' ')[0]}</span>!
    </div>
  </div>
) : (
  <div id="googleSignInDiv" className="flex justify-center"></div>
)}

    </div>
  );
};

export default AuthButton;
