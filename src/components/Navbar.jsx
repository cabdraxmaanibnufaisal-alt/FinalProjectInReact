import React from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const {user, signOut} = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }
  return (
  <nav className='flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4'>
    <Link to= '/' className='text-xl font-bold text-teal-700'>SkillSwap</Link>
    <div className='flex items-center gap-5'>
        <Link to='/'>Home</Link>
        <Link to='/browse'>Browse</Link>
        {user ? (
          <>
          <Link to='/dashboard' >Dashboard</Link>
          <button 
          onClick={handleSignOut}
          className='rounded-lg border border-teal-700 px-4 py-2 text-teal-700'
          >Sign Out</button>
        </>): (
          <Link to='/auth' className='rounded-lg bg-teal-700 px-4 py-2 text-white' >Sign in</Link>
        )}
    </div>
    </nav>
  )
}
