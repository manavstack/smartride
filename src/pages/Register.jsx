import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Save token to localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/dashboard');
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-gray-100 antialiased min-h-screen flex items-center justify-center relative overflow-hidden bg-pattern transition-colors duration-300">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[10%] -left-[5%] w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen animate-blob opacity-40 dark:opacity-20"></div>
        <div className="absolute top-[20%] -right-[5%] w-[35rem] h-[35rem] bg-emerald-500/10 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen animate-blob animation-delay-2000 opacity-40 dark:opacity-20"></div>
        <div className="absolute -bottom-[10%] left-[20%] w-[45rem] h-[45rem] bg-primary/10 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen animate-blob animation-delay-4000 opacity-40 dark:opacity-20"></div>
      </div>
      <main className="relative z-10 w-full max-w-md px-6 py-10 md:px-8">
        <div className="bg-white dark:bg-card-dark rounded-xl shadow-xl border border-slate-100 dark:border-slate-700/50 p-8 md:p-10 transform transition-all hover:shadow-2xl dark:shadow-slate-900/50">
          <div className="flex flex-col items-center justify-center mb-8">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/30">
                <span className="material-icons text-white text-2xl">directions_car</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">SmartRide</span>
            </Link>
            <h1 className="text-lg text-slate-500 dark:text-slate-400 font-medium">Create an account to get started.</h1>
          </div>

          {error && (
            <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2" htmlFor="username">Username</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-icons text-slate-400 dark:text-slate-500 group-focus-within:text-primary transition-colors text-lg">person_outline</span>
                </div>
                <input 
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-700 rounded-lg leading-5 bg-slate-50 dark:bg-input-dark text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition duration-150 ease-in-out sm:text-sm" 
                  id="username" 
                  name="username" 
                  placeholder="johndoe" 
                  required 
                  type="text" 
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2" htmlFor="email">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-icons text-slate-400 dark:text-slate-500 group-focus-within:text-primary transition-colors text-lg">mail_outline</span>
                </div>
                <input 
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-700 rounded-lg leading-5 bg-slate-50 dark:bg-input-dark text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition duration-150 ease-in-out sm:text-sm" 
                  id="email" 
                  name="email" 
                  placeholder="johndoe@example.com" 
                  required 
                  type="email" 
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2" htmlFor="phone">Phone Number</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-icons text-slate-400 dark:text-slate-500 group-focus-within:text-primary transition-colors text-lg">phone</span>
                </div>
                <input 
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-700 rounded-lg leading-5 bg-slate-50 dark:bg-input-dark text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition duration-150 ease-in-out sm:text-sm" 
                  id="phone" 
                  name="phone" 
                  placeholder="+91 9876543210" 
                  required 
                  type="tel" 
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2" htmlFor="password">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-icons text-slate-400 dark:text-slate-500 group-focus-within:text-primary transition-colors text-lg">lock_outline</span>
                </div>
                <input 
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-700 rounded-lg leading-5 bg-slate-50 dark:bg-input-dark text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition duration-150 ease-in-out sm:text-sm" 
                  id="password" 
                  name="password" 
                  placeholder="•••••••••" 
                  required 
                  type="password" 
                  minLength="6"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>
            
            <div className="pt-2">
              <button 
                type="submit" 
                disabled={loading}
                className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg shadow-primary/30 text-sm font-bold text-white bg-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-card-dark transition-all duration-200 transform hover:-translate-y-0.5 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Creating Account...' : 'Sign Up'}
              </button>
            </div>
            
            <div>
              <Link to="/" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 dark:focus:ring-offset-card-dark transition-all duration-200">
                Cancel
              </Link>
            </div>
          </form>
          
          <div className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Already have an account?
            <Link className="font-bold text-primary hover:text-blue-600 dark:hover:text-blue-400 transition-colors ml-1" to="/login">
              Log In
            </Link>
          </div>
        </div>
        <div className="mt-6 text-center text-xs text-slate-500 dark:text-slate-600">
          © 2026 SmartRide Inc. All rights reserved.
        </div>
      </main>
    </div>
  );
}
