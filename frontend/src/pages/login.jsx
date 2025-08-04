import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

function Login() {
  const navigate = useNavigate();
  const { backendUrl, setIsLoggedin, getUserData } = useContext(AppContext);

  const [state, setState] = useState('sign up');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      const url = state === 'sign up' ? `${backendUrl}/api/auth/register` : `${backendUrl}/api/auth/login`;
      const data = state === 'sign up' ? { name, email, password } : { email, password };
      console.log('Request URL:', url);
      console.log('Request Body:', data);

      axios.defaults.withCredentials = true;
      const { data: response } = await axios.post(url, data);

      if (response.success) {
        setIsLoggedin(true);
        await getUserData(); // Fetch user data after registration/login
        toast.success(state === 'sign up' ? 'Account created successfully!' : 'Login successful!');
        navigate('/');
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error('Error details:', error.response?.status, error.response?.data, error.message);
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-cover bg-center'>
      <img src={assets.logo} onClick={() => navigate('/')} alt="" className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer' />
      <div className='bg-indigo-300 p-10 rounded-lg shadow-lg sm:w-96 text-slate-900'>
        <h2 className='text-3xl font-semibold text-slate-900 text-center mb-3'>
          {state === 'sign up' ? 'Create Account' : 'Login'}
        </h2>
        <p className='text-center mb-4'>
          {state === 'sign up' ? 'Create your account' : 'Login to your account'}
        </p>
        <form onSubmit={onSubmitHandler}>
          {state === 'sign up' && (
            <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
              <img src={assets.person_icon} alt="" />
              <input onChange={(e) => setName(e.target.value)} value={name} className='bg-transparent outline-none text-white' type="text" placeholder='Full Name' required />
            </div>
          )}
          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
            <img src={assets.mail_icon} alt="" />
            <input onChange={(e) => setEmail(e.target.value)} value={email} className='bg-transparent outline-none text-white' type="email" placeholder='Email Id' required />
          </div>
          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
            <img src={assets.lock_icon} alt="" />
            <input onChange={(e) => setPassword(e.target.value)} value={password} className='bg-transparent outline-none text-white' type="password" placeholder='Password' required />
          </div>
          <p onClick={() => navigate('/reset-password')} className='mb-4 text-slate-900 cursor-pointer'>Forgot Password?</p>
          <button className='w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 font-medium'>{state}</button>
        </form>
        {state === 'sign up' ? (
          <p className='text-center'>Already have an account?{' '}
            <span onClick={() => setState('Login')} className='cursor-pointer underline'>Login here</span>
          </p>
        ) : (
          <p className='text-center'>Dont have an account?{' '}
            <span onClick={() => setState('sign up')} className='cursor-pointer underline'>sign up</span>
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;