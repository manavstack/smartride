import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProfileModal from '../components/ProfileModal';

export default function CreateRide() {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    time: '',
    passengers: 3,
    price: '',
    preferences: {
      smoking: false,
      pets: false,
      music: true
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getMockCalculations = (fromStr, toStr) => {
    if (fromStr.length > 2 && toStr.length > 2) {
      const baseDist = Math.abs((fromStr.charCodeAt(0) + toStr.charCodeAt(0) + fromStr.length * toStr.length) * 17 % 900) + 40;
      const hours = Math.floor(baseDist / 65);
      const mins = Math.round((baseDist % 65) / 65 * 60);
      return { dist: `${baseDist} km`, dur: `${hours || 1}h ${mins}m` };
    }
    return { dist: 'Calc...', dur: 'Calc...' };
  };

  const { dist, dur } = getMockCalculations(formData.from, formData.to);

  // Handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePreferenceChange = (pref) => {
    setFormData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [pref]: !prev.preferences[pref]
      }
    }));
  };

  const incrementPassengers = () => {
    if (formData.passengers < 10) {
      setFormData(prev => ({ ...prev, passengers: prev.passengers + 1 }));
    }
  };

  const decrementPassengers = () => {
    if (formData.passengers > 1) {
      setFormData(prev => ({ ...prev, passengers: prev.passengers - 1 }));
    }
  };

  const handleSwap = () => {
    setFormData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('You must be logged in to create a ride.');
        setLoading(false);
        return;
      }

      // Convert price to number just in case
      const payload = {
        ...formData,
        price: parseFloat(formData.price)
      };

      const response = await fetch('/api/rides', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success) {
        navigate('/rides'); // Navigate to My Rides upon success
      } else {
        setError(data.error || 'Failed to publish ride. Please check fields.');
      }
    } catch (err) {
      setError('A network error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-surface-light dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800/60 backdrop-blur-md bg-opacity-90 dark:bg-opacity-90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl">
                S
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">SmartRide</span>
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link className="px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors" to="/dashboard">Find a Ride</Link>
              <Link className="text-primary font-semibold px-3 py-2 text-sm transition-colors border-b-2 border-primary" to="/create-ride">Offer a Ride</Link>
              <Link className="px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors" to="/rides">My Rides</Link>
              <Link className="px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors" to="/requests">Inbox</Link>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsProfileOpen(true)}
                className="h-8 w-8 rounded-full overflow-hidden border-2 border-primary/20 hover:border-primary transition-colors focus:outline-none">
                <img alt="User Avatar" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBY0yZefP1gNbbxLITem_LnlccETfmlx95RcWvviI_KpQt4O0C4OAvcbORdwgB0h6MnDrCfZzxJroQTPtKhB4lcTULqi9ORBcSb9tM6FckcEXholiC0Mpsj2SeNuqhCdE9bn9h1kggHay5_HKz-T11kbszGQ_szwg9V2J7QeoLSc9S5V6_Yl86vq-lX36Yks2od3803f9x_izYndjtyfmMXGeWDrAYDcSfdS---wkvvd1INE7auZEZZFKEuCMYfuiOwbnZYGbOBipc" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:h-[800px]">
          {/* Left Pane: Input Form */}
          <div className="lg:col-span-5 flex flex-col h-full">
            <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-xl dark:shadow-black/20 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col h-full justify-between">
              <div>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Create a New Ride</h1>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Fill in the details below to publish your route and find passengers.</p>
                </div>

                {error && (
                  <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <span className="block sm:inline">{error}</span>
                  </div>
                )}

                <form className="space-y-6" id="createRideForm" onSubmit={handleSubmit}>
                  {/* Route Section */}
                  <div className="relative pl-8 space-y-6 before:content-[''] before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-primary before:to-emerald-400 before:opacity-30">
                    <div className="relative group">
                      <div className="absolute -left-8 top-3 w-4 h-4 rounded-full border-4 border-primary bg-surface-light dark:bg-surface-dark z-10"></div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5" htmlFor="from">From</label>
                      <div className="relative">
                        <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none shadow-sm" id="from" name="from" placeholder="E.g., Delhi" required type="text" value={formData.from} onChange={handleInputChange} />
                        <span className="material-icons absolute left-3 top-3 text-slate-400 group-focus-within:text-primary transition-colors text-lg">my_location</span>
                      </div>
                    </div>
                    
                    <button onClick={handleSwap} className="absolute -left-[22px] top-[45%] z-20 w-6 h-6 rounded-full bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all shadow-sm" type="button">
                      <span className="material-icons text-sm">swap_vert</span>
                    </button>
                    
                    <div className="relative group">
                      <div className="absolute -left-8 top-3 w-4 h-4 rounded-full border-4 border-emerald-400 bg-surface-light dark:bg-surface-dark z-10"></div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5" htmlFor="to">To</label>
                      <div className="relative">
                        <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none shadow-sm" id="to" name="to" placeholder="E.g., Bombay" required type="text" value={formData.to} onChange={handleInputChange} />
                        <span className="material-icons absolute left-3 top-3 text-slate-400 group-focus-within:text-emerald-400 transition-colors text-lg">location_on</span>
                      </div>
                    </div>
                  </div>
                  
                  <hr className="border-slate-200 dark:border-slate-800 my-6" />
                  
                  {/* Date & Time Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1 group">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5" htmlFor="date">Date</label>
                      <div className="relative">
                        <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none shadow-sm [color-scheme:dark]" id="date" name="date" required type="date" value={formData.date} onChange={handleInputChange} />
                        <span className="material-icons absolute left-3 top-3 text-slate-400 group-focus-within:text-primary transition-colors text-lg">calendar_today</span>
                      </div>
                    </div>
                    <div className="col-span-2 sm:col-span-1 group">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5" htmlFor="time">Time</label>
                      <div className="relative">
                        <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none shadow-sm [color-scheme:dark]" id="time" name="time" required type="time" value={formData.time} onChange={handleInputChange} />
                        <span className="material-icons absolute left-3 top-3 text-slate-400 group-focus-within:text-primary transition-colors text-lg">schedule</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Seats & Price Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Passengers</label>
                      <div className="flex items-center bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg p-1 shadow-sm">
                        <button onClick={decrementPassengers} className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors" type="button">
                          <span className="material-icons text-sm">remove</span>
                        </button>
                        <input className="w-full text-center bg-transparent border-none text-slate-900 dark:text-white font-semibold focus:ring-0 p-0" readOnly type="text" value={formData.passengers} />
                        <button onClick={incrementPassengers} className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors" type="button">
                          <span className="material-icons text-sm">add</span>
                        </button>
                      </div>
                    </div>
                    <div className="col-span-2 sm:col-span-1 group">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5" htmlFor="price">Price / Seat</label>
                      <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400 font-semibold group-focus-within:text-primary transition-colors">RS</span>
                        <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg py-3 pl-9 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none shadow-sm font-semibold" id="price" min="0" name="price" placeholder="1500" required step="any" type="number" value={formData.price} onChange={handleInputChange} />
                      </div>
                    </div>
                  </div>
                  
                  {/* Preferences */}
                  <div className="pt-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Preferences</label>
                    <div className="flex flex-wrap gap-2">
                      <label className="cursor-pointer">
                        <input checked={!formData.preferences.smoking} onChange={() => handlePreferenceChange('smoking')} className="peer sr-only" type="checkbox" />
                        <span className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-background-dark text-slate-500 dark:text-slate-400 peer-checked:bg-primary/20 peer-checked:text-primary peer-checked:border-primary/50 transition-all flex items-center gap-1">
                          <span className="material-icons text-[14px]">smoke_free</span> No Smoking
                        </span>
                      </label>
                      <label className="cursor-pointer">
                        <input checked={formData.preferences.pets} onChange={() => handlePreferenceChange('pets')} className="peer sr-only" type="checkbox" />
                        <span className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-background-dark text-slate-500 dark:text-slate-400 peer-checked:bg-primary/20 peer-checked:text-primary peer-checked:border-primary/50 transition-all flex items-center gap-1">
                          <span className="material-icons text-[14px]">pets</span> Pets Allowed
                        </span>
                      </label>
                      <label className="cursor-pointer">
                        <input checked={formData.preferences.music} onChange={() => handlePreferenceChange('music')} className="peer sr-only" type="checkbox" />
                        <span className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-background-dark text-slate-500 dark:text-slate-400 peer-checked:bg-primary/20 peer-checked:text-primary peer-checked:border-primary/50 transition-all flex items-center gap-1">
                          <span className="material-icons text-[14px]">music_note</span> Music
                        </span>
                      </label>
                    </div>
                  </div>
                </form>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                 <button disabled={loading} form="createRideForm" type="submit" className={`w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all transform hover:scale-[1.01] flex items-center justify-center gap-2 group ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}>
                   <span>{loading ? 'Publishing...' : 'Publish Ride'}</span>
                   {!loading && <span className="material-icons text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>}
                 </button>
                 <Link to="/dashboard" className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/5 transition-all flex items-center justify-center gap-2 group">
                   <span className="material-icons text-xl group-hover:-translate-x-1 transition-transform">arrow_back</span>
                   <span>Cancel &amp; Back</span>
                 </Link>
              </div>
            </div>
          </div>
          {/* Right Pane: Map Placeholder */}
          <div className="lg:col-span-7 h-[400px] lg:h-auto rounded-2xl overflow-hidden shadow-xl dark:shadow-black/30 border border-slate-200 dark:border-slate-800 relative group">
            <div className="absolute inset-0 bg-slate-200 dark:bg-[#0f151c] map-pattern"></div>
            <div className="absolute inset-0 opacity-60 dark:opacity-40 mix-blend-multiply dark:mix-blend-luminosity bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBc3R1YwQR_DnqmvhCJ3Hw_DLP-9kbvT-JxHgzKB6TmfI6ZnOaXJmJudULfyi_dOal5QDKzulmFhXLGDQyt3xH3_xaDfjsUBiiHln4UlI58Cj-rNvXm32nTp8cZY_YojWTDnQGL7Exs589URsEhYFjaqgQraV5bbx8bVaZBY4twzPPBxY7ijKpUwicG25mmVGorYQ8Eef2TG0akgF5zhfJvWeg6db3yRQUrFNU-fgLvhNDvXFlBQjysP3EoOWqyi0M1fK5w-IwIMLU')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surface-light dark:to-surface-dark/90 opacity-80"></div>
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
              <div className="flex justify-end gap-2">
                <button className="bg-surface-light dark:bg-surface-dark text-slate-700 dark:text-slate-200 p-2 rounded-lg shadow-md hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <span className="material-icons">layers</span>
                </button>
                <button className="bg-surface-light dark:bg-surface-dark text-slate-700 dark:text-slate-200 p-2 rounded-lg shadow-md hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <span className="material-icons">fullscreen</span>
                </button>
              </div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg className="w-full h-full absolute inset-0 drop-shadow-xl" viewBox="0 0 800 600" preserveAspectRatio="none">
                  <path id="routeLine" className="opacity-80 animate-pulse" d="M 200 450 Q 400 300 600 150" fill="none" stroke="#137fec" strokeDasharray="8 4" strokeWidth="4"></path>
                  <path d="M 200 450 Q 400 300 600 150" fill="none" stroke="#137fec" strokeWidth="2"></path>
                  {loading && (
                    <text className="material-icons" fontSize="40" fill="#137fec" style={{ transform: "translate(-20px, 10px)" }}>
                      directions_car
                      <animateMotion dur="2s" repeatCount="indefinite">
                        <mpath href="#routeLine" />
                      </animateMotion>
                    </text>
                  )}
                </svg>
                <div className="absolute left-[25%] bottom-[25%] flex flex-col items-center">
                  <div className="bg-white dark:bg-surface-dark px-3 py-1 rounded-full shadow-lg text-xs font-bold mb-2 whitespace-nowrap border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white">
                    {formData.from ? formData.from.toUpperCase() : 'SOURCE'} <span className="text-slate-400 font-normal ml-1">{formData.time || '--:--'}</span>
                  </div>
                  <div className="w-4 h-4 rounded-full border-4 border-white dark:border-surface-dark bg-primary shadow-lg ring-4 ring-primary/20"></div>
                </div>
                <div className="absolute right-[20%] top-[25%] translate-x-[50%] translate-y-[-50%] flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full border-4 border-white dark:border-surface-dark bg-emerald-500 shadow-lg ring-4 ring-emerald-500/20 flex items-center justify-center text-white mb-2 z-10">
                    <span className="material-icons text-sm">flag</span>
                  </div>
                  <div className="bg-white dark:bg-surface-dark px-3 py-1 rounded-full shadow-lg text-xs font-bold whitespace-nowrap border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white">
                    {formData.to ? formData.to.toUpperCase() : 'DESTINATION'} <span className="text-slate-400 font-normal ml-1">Arrival</span>
                  </div>
                </div>
              </div>
              <div className="mt-auto bg-surface-light dark:bg-surface-dark/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 p-4 rounded-xl shadow-lg w-full max-w-sm mx-auto animate-fade-in-up pointer-events-none">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white">Route Summary</h3>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full font-medium">Auto-mapped</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 pt-3">
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-wider text-slate-500 mb-0.5">Distance</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{dist}</span>
                  </div>
                  <div className="flex flex-col text-center">
                    <span className="text-xs uppercase tracking-wider text-slate-500 mb-0.5">Duration</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{dur}</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-xs uppercase tracking-wider text-slate-500 mb-0.5">Settings</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{formData.passengers} Seats</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Extracted Profile Settings Modal */}
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />

    </div>
  );
}
