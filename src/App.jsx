import React from 'react'
import {  Route , Routes } from "react-router";
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Browse } from './pages/Browse';
import {Dashboard} from './pages/Dashboard';
import {SkillDetails} from './pages/SkillDetails';
import { Auth } from './pages/Auth';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRouter } from './components/ProtectedRoute';
import { ProfileForm } from './components/ProfileForm';
import Profile from './pages/Profile';


export const App = () => {
  return (
   <AuthProvider>
    <div className=' flex min-h-screen flex-col text-slate-900'>
    <Navbar />

       <main className='mx-auto w-full max-w-5xl flex-1 px-6 py-8'>
       <Routes >
      <Route path='/' element={<Home/> } />
      <Route path='/auth' element={<Auth/> } />
      <Route path='/browse' element={<Browse/> } />
      <Route path='/skills/:id' element={<SkillDetails/> } />

      <Route path='/dashboard' element={<ProtectedRouter> <Dashboard/> </ProtectedRouter>} />
      <Route path='/profile' element={<ProtectedRouter> <Profile/> </ProtectedRouter>} />
    </Routes>
    </main>
    <Footer />
    </div>
  
   </AuthProvider>
  )
}
export default App


