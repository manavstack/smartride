import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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
      const response = await fetch('/api/auth/login', {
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
        setError(data.error || 'Login failed');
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
            <h1 className="text-lg text-slate-500 dark:text-slate-400 font-medium">Welcome back! Please login.</h1>
          </div>
          
          {error && (
            <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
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
                  placeholder="Manav@example.com" 
                  required 
                  type="email" 
                  value={formData.email}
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
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input className="h-4 w-4 text-primary focus:ring-primary border-slate-300 rounded bg-slate-50 dark:bg-slate-800 dark:border-slate-600 cursor-pointer" id="remember-me" name="remember-me" type="checkbox" />
                <label className="ml-2 block text-sm text-slate-600 dark:text-slate-400 cursor-pointer select-none" htmlFor="remember-me">
                  Remember me
                </label>
              </div>
              <div className="text-sm">
                <a className="font-semibold text-primary hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#">Forgot password?</a>
              </div>
            </div>
            <div>
              <button 
                type="submit" 
                disabled={loading}
                className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg shadow-primary/30 text-sm font-bold text-white bg-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-card-dark transition-all duration-200 transform hover:-translate-y-0.5 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Logging In...' : 'Log In'}
              </button>
            </div>
            <div>
              <Link to="/" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 dark:focus:ring-offset-card-dark transition-all duration-200">
                Back
              </Link>
            </div>
          </form>
          <div className="mt-8 relative">
            <div aria-hidden="true" className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white dark:bg-card-dark text-slate-500 dark:text-slate-400">or continue with</span>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button className="w-full inline-flex justify-center py-2.5 px-4 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm bg-white dark:bg-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors" type="button">
              <span className="sr-only">Sign in with Google</span>
              <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
              </svg>
            </button>
            <button className="w-full inline-flex justify-center py-2.5 px-4 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm bg-white dark:bg-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors" type="button">
              <span className="sr-only">Sign in with Apple</span>
              <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.5293 18.0003C12.5293 18.0003 12.5293 18.0003 12.5293 18.0003C12.5293 18.0003 12.5293 18.0003 12.5293 18.0003M13.8561 17.6599C14.072 17.5857 14.3006 17.5599 14.524 17.5834C14.7475 17.6069 14.9599 17.6791 15.1453 17.7944C16.8972 18.9109 18.5255 18.7303 18.5255 18.7303C18.5255 18.7303 18.5283 18.7297 18.5312 18.7291C19.7825 18.2575 20.8996 17.218 21.6882 16.0357C22.0945 15.4243 22.3888 14.757 22.5645 14.0536C21.0542 13.3323 20.2505 11.6496 20.6622 10.0275C21.0739 8.40537 22.5835 7.31168 24 7.59253C23.5134 5.25367 21.9056 3.23898 19.6455 2.11202C18.5222 1.55106 17.2917 1.25977 16.0401 1.25977C14.5029 1.25977 12.9657 1.25977 11.4284 1.25977C10.7494 1.25977 10.0818 1.47407 9.50742 1.87652C8.61462 2.50346 7.95374 3.39169 7.62582 4.41432C7.2979 5.43695 7.31952 6.54084 7.68752 7.55295C8.05553 8.56505 8.7519 9.42905 9.67385 10.0163C10.5958 10.6035 11.6918 10.8802 12.7938 10.8038C12.8711 11.3322 12.8124 11.8706 12.6224 12.3752C12.4324 12.8799 12.1167 13.3361 11.7011 13.7063C11.2855 14.0765 10.7821 14.3499 10.2323 14.5042C9.68254 14.6586 9.10237 14.6893 8.53931 14.594C7.81711 14.4716 7.12457 14.1678 6.51351 13.7042C6.51351 13.7042 6.51064 13.702 6.50777 13.7042C3.12386 16.2734 3.39343 22.0494 6.82902 22.7366C8.83511 23.1378 10.9255 22.9529 12.8252 22.2057C14.7249 21.4586 16.3456 20.1837 17.4761 18.5445C16.3986 18.8475 15.228 18.6656 14.3164 18.0673C14.1378 17.9499 13.9806 17.8105 13.8475 17.6542L13.8561 17.6599Z"></path>
              </svg>
            </button>
          </div>
          <div className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Don't have an account?
            <Link className="font-bold text-primary hover:text-blue-600 dark:hover:text-blue-400 transition-colors ml-1" to="/register">
              Sign Up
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
