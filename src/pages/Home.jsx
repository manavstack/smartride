import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display flex flex-col lg:overflow-hidden min-h-screen">
      {/* Top Navigation */}
      <nav className="w-full border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-background-dark/80 backdrop-blur-md z-50 fixed top-0">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-eco-green flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <span className="material-icons text-2xl">directions_car</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Smart<span className="text-primary">Ride</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
            <a className="hover:text-primary transition-colors" href="#">How it Works</a>
            <a className="hover:text-primary transition-colors" href="#">Safety</a>
            <a className="hover:text-primary transition-colors" href="#">Business</a>
            <a className="hover:text-primary transition-colors" href="#">Help</a>
          </div>
          <div className="flex items-center">
            <Link to="/login" className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary text-sm font-semibold transition-all hover:bg-primary/5">
              <span className="material-icons text-lg">login</span>
              Log In
            </Link>
            <button onClick={toggleTheme} className="ml-4 p-2 flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              <span className="material-icons">{isDark ? 'light_mode' : 'dark_mode'}</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="flex flex-col-reverse lg:flex-row flex-1 pt-20 lg:h-screen">
        {/* Left Sidebar: Registration Portal */}
        <aside id="register" className="w-full lg:w-[400px] xl:w-[450px] bg-white dark:bg-[#15202b] border-r border-slate-200 dark:border-slate-800 flex flex-col lg:overflow-y-auto relative z-20 shadow-xl">
          <div className="p-8 flex-1 flex flex-col justify-center">
            <div className="mb-8">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-eco-green/10 text-eco-green text-xs font-bold uppercase tracking-wider mb-4 border border-eco-green/20">
                <span className="material-icons text-sm">eco</span> Sustainable Choice
              </span>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Join the movement.</h2>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">Create your account to start sharing rides, saving costs, and reducing your carbon footprint today.</p>
            </div>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wide">First Name</label>
                  <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-slate-400" placeholder="Manav" type="text" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wide">Last Name</label>
                  <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-slate-400" placeholder="Mishra" type="text" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wide">Work Email</label>
                <div className="relative">
                  <span className="material-icons absolute left-3.5 top-3.5 text-slate-400 text-lg">mail_outline</span>
                  <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-slate-400" placeholder="name@company.com" type="email" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wide">Password</label>
                <div className="relative">
                  <span className="material-icons absolute left-3.5 top-3.5 text-slate-400 text-lg">lock_outline</span>
                  <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-slate-400" placeholder="Create a strong password" type="password" />
                </div>
                <p className="text-xs text-slate-500 mt-1">Must be at least 8 characters long.</p>
              </div>
              <Link to="/dashboard" className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3.5 rounded-lg shadow-lg shadow-primary/25 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 mt-4 text-center">
                <span>ACCOUNT CREATED ??? <br/> go ahead!!! <br/> else press sign in below</span>
                <span className="material-icons text-sm">arrow_forward</span>
              </Link>
            </form>
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Already have an account? <Link className="text-primary font-semibold hover:underline" to="/login">Sign in here</Link>
              </p>
            </div>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-[#0c1219] border-t border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1"><span className="material-icons text-eco-green text-sm">verified_user</span> Verified Drivers</span>
              <span className="flex items-center gap-1"><span className="material-icons text-eco-green text-sm">lock</span> Secure Pay</span>
            </div>
          </div>
        </aside>

        {/* Main Content Area: Hero & Search */}
        <main className="flex-1 relative flex flex-col overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img alt="Abstract blurred city map background view" className="w-full h-full object-cover opacity-20 dark:opacity-40 filter saturate-0 contrast-[1.25] mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUiGi84xv6hb_MelC6_EKPk5BqMy4xMzLgiTWWn6l1eHTFD0siKgc_M-XcOpDOM8y0GgLt0EyGrD0FOePCusrDgTsEBwDCPCPeiD9C04dPmTQ2a4ss8cry5brJ0hF2llf9V5x-ibvIJxGdgiJcQEvfVuuRqmoiO9_fB0GaZn-2rSn2jUDE7HGv6Q4T2tMeaziGove_9g7ZS0ii-yFyf8c8ieRiPlAKjpstdxUtSxwG2w5fr2Y8x7IBEQt2NsvwSqpR7B3IZxmyLYo" />
            <div className="absolute inset-0 bg-gradient-to-br from-background-light/90 via-background-light/50 to-background-light/90 dark:from-background-dark dark:via-background-dark/80 dark:to-background-dark/95"></div>
          </div>
          
          <div className="relative z-10 flex flex-col items-center justify-center h-full px-8 max-w-5xl mx-auto w-full">
            <div className="text-center mb-12 animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.1]">
                Commute <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-eco-green">Smarter,</span> <br /> Together.
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-medium">
                Connect with coworkers and neighbors. Save money on gas, reduce traffic, and help the planet breathe a little easier.
              </p>
            </div>

            <div className="w-full bg-white dark:bg-[#15202b] rounded-2xl shadow-2xl shadow-black/20 p-2 md:p-3 border border-slate-200 dark:border-slate-700/50 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row items-center divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-700">
                <div className="flex-1 w-full px-4 py-3 md:py-2 relative group cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl transition-colors">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">From</label>
                  <div className="flex items-center gap-2">
                    <span className="material-icons text-primary text-xl">trip_origin</span>
                    <input className="w-full bg-transparent border-none p-0 text-slate-900 dark:text-white font-semibold placeholder:text-slate-500 focus:ring-0 text-lg" placeholder="Current Location" type="text" />
                  </div>
                </div>
                <div className="flex-1 w-full px-4 py-3 md:py-2 relative group cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl transition-colors">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">To</label>
                  <div className="flex items-center gap-2">
                    <span className="material-icons text-primary text-xl">place</span>
                    <input className="w-full bg-transparent border-none p-0 text-slate-900 dark:text-white font-semibold placeholder:text-slate-500 focus:ring-0 text-lg" placeholder="Destination" type="text" />
                  </div>
                </div>
                <div className="w-full md:w-48 px-4 py-3 md:py-2 relative group cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl transition-colors">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Date</label>
                  <div className="flex items-center gap-2">
                    <span className="material-icons text-primary text-xl">calendar_today</span>
                    <input className="w-full bg-transparent border-none p-0 text-slate-900 dark:text-white font-semibold placeholder:text-slate-500 focus:ring-0 text-lg" placeholder="Today" type="text" />
                  </div>
                </div>
                <div className="p-2 w-full md:w-auto">
                  <Link to="/dashboard" className="w-full md:w-auto h-16 md:h-20 px-8 bg-primary hover:bg-blue-600 rounded-xl text-white font-bold text-lg shadow-lg shadow-primary/30 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
                    <span className="material-icons">search</span>
                    <span className="md:hidden">Search Rides</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full max-w-4xl">
              <div className="bg-white/5 dark:bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-xl flex items-start gap-4 hover:bg-white/10 transition-colors cursor-default group">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-icons">savings</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">Cost Effective</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Save up to 60% on your daily commute costs.</p>
                </div>
              </div>
              <div className="bg-white/5 dark:bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-xl flex items-start gap-4 hover:bg-white/10 transition-colors cursor-default group">
                <div className="w-12 h-12 rounded-lg bg-eco-green/20 flex items-center justify-center text-eco-green group-hover:bg-eco-green group-hover:text-white transition-colors">
                  <span className="material-icons">forest</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">Eco-Friendly</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Reduce CO2 emissions with every shared mile.</p>
                </div>
              </div>
              <div className="bg-white/5 dark:bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-xl flex items-start gap-4 hover:bg-white/10 transition-colors cursor-default group">
                <div className="w-12 h-12 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                  <span className="material-icons">verified</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">Safe &amp; Secure</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">ID verification for all drivers and passengers.</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
