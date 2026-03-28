import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProfileModal from '../components/ProfileModal';

export default function Dashboard() {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [requestedRides, setRequestedRides] = useState([]);
  const [bookingLoading, setBookingLoading] = useState(null);

  const fetchRides = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      // Construct Search Queries
      let url = '/api/rides/available';
      if (searchFrom || searchTo) {
        url += `?from=${searchFrom}&to=${searchTo}`;
      }

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setRides(data.data);
      }
    } catch (err) {
      console.error('Failed to load rides', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRides();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRides();
  };

  const handleBookRide = async (rideId) => {
    setBookingLoading(rideId);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ rideId })
      });
      const data = await response.json();
      
      if (data.success) {
        setRequestedRides(prev => [...prev, rideId]);
        alert('Booking request sent specifically to the driver! Track it dynamically from your Inbox.');
      } else {
        alert(data.error || 'Failed to request ride');
      }
    } catch (err) {
      alert('Network error connecting to the bookings endpoint.');
    } finally {
      setBookingLoading(null);
    }
  };

  // Helper formatting features
  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 font-display min-h-screen overflow-hidden flex flex-col md:flex-row">
      {/* Left Navigation Sidebar */}
      <aside className="w-full md:w-64 flex-shrink-0 bg-white dark:bg-surface-dark border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen fixed md:relative z-20 hidden md:flex">
        <Link to="/" className="p-6 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
            <span className="material-icons">directions_car</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">SmartRide</span>
        </Link>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <Link className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-semibold transition-colors" to="/dashboard">
            <span className="material-icons">dashboard</span>
            <span>Dashboard</span>
          </Link>
          <Link className="flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-hover hover:text-slate-900 dark:hover:text-white transition-colors group" to="/create-ride">
            <span className="material-icons group-hover:text-primary transition-colors">add_circle</span>
            <span>Create Ride</span>
          </Link>
          <Link className="flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-hover hover:text-slate-900 dark:hover:text-white transition-colors group" to="/rides">
            <span className="material-icons group-hover:text-primary transition-colors">history</span>
            <span>My Rides</span>
          </Link>
          <Link className="flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-hover hover:text-slate-900 dark:hover:text-white transition-colors group" to="/requests">
            <span className="material-icons group-hover:text-primary transition-colors">inbox</span>
            <span>Inbox</span>
          </Link>
          <button className="w-full text-left flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-hover hover:text-slate-900 dark:hover:text-white transition-colors group" onClick={() => setIsProfileOpen(true)}>
            <span className="material-icons group-hover:text-primary transition-colors">person</span>
            <span>Profile</span>
          </button>
        </nav>
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
           <Link className="flex items-center space-x-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors" to="/">
             <span className="material-icons">logout</span>
             <span>Log out</span>
           </Link>
        </div>
      </aside>
      {/* Mobile Header */}
      <header className="md:hidden bg-surface-dark p-4 flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
            <span className="material-icons text-sm">directions_car</span>
          </div>
          <span className="font-bold text-white">SmartRide</span>
        </div>
        <button className="text-white">
          <span className="material-icons">menu</span>
        </button>
      </header>
      
      {/* Center Main Content */}
      <main className="flex-1 flex flex-col h-[calc(100vh-65px)] md:h-screen overflow-hidden relative">
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8 pb-24">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Hello! 👋</h1>
            <p className="text-slate-500 dark:text-slate-400">Ready to find your next ride? There are <span className="text-green-700 font-semibold">{rides.length} rides</span> available.</p>
          </div>
          
          {/* Search Form */}
          <form className="bg-white dark:bg-surface-dark p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-8" onSubmit={handleSearch}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-4 space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">From</label>
                <div className="relative group">
                  <span className="absolute left-3 top-3 text-slate-400 group-focus-within:text-primary transition-colors material-icons text-lg">my_location</span>
                  <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:text-white placeholder-slate-400" placeholder="Source location..." type="text" value={searchFrom} onChange={(e) => setSearchFrom(e.target.value)} />
                </div>
              </div>
              <div className="hidden md:flex md:col-span-1 justify-center items-center pb-2">
                <span className="material-icons text-slate-400">arrow_forward</span>
              </div>
              <div className="md:col-span-4 space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">To</label>
                <div className="relative group">
                  <span className="absolute left-3 top-3 text-slate-400 group-focus-within:text-primary transition-colors material-icons text-lg">location_on</span>
                  <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:text-white placeholder-slate-400" placeholder="Destination..." type="text" value={searchTo} onChange={(e) => setSearchTo(e.target.value)} />
                </div>
              </div>
              <div className="md:col-span-3">
                <button type="submit" className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-xl transition-all shadow-lg shadow-primary/30 flex items-center justify-center space-x-2">
                  <span className="material-icons text-sm">search</span>
                  <span>Find Ride</span>
                </button>
              </div>
            </div>
          </form>

          <div className="space-y-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Available Rides</h2>
              <div className="flex space-x-2">
                <button className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20" onClick={() => { setSearchFrom(''); setSearchTo(''); fetchRides(); }}>All</button>
              </div>
            </div>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center py-10 opacity-60">
                <span className="material-icons animate-spin text-primary text-4xl mb-2">autorenew</span>
                <p className="text-slate-500">Searching active rides...</p>
              </div>
            ) : rides.length === 0 ? (
              <div className="bg-white dark:bg-surface-dark p-8 rounded-2xl text-center border border-slate-200 dark:border-slate-800 shadow-sm text-slate-500">
                 <span className="material-icons text-5xl opacity-40 mb-3">not_listed_location</span>
                 <p className="font-semibold text-slate-700 dark:text-slate-300">No rides available!</p>
                 <p className="text-sm">Try widening your search criteria.</p>
              </div>
            ) : rides.map(ride => (
              <div key={ride._id} className={`bg-white dark:bg-surface-dark p-0 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 transition-all group overflow-hidden flex flex-col md:flex-row ${ride.status === 'Full' ? 'opacity-75 grayscale-[0.5]' : 'hover:border-primary/50'}`}>
                <div className="p-6 flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        {ride.creator && ride.creator.username ? ride.creator.username.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white capitalize">{ride.creator?.username || 'User'}</h3>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`block text-xl font-bold ${ride.status==='Full' ? 'text-slate-400': 'text-primary'}`}>RS {ride.price}/-</span>
                      <span className="text-xs text-slate-500">per seat</span>
                    </div>
                  </div>
                  
                  {/* Route Timeline */}
                  <div className="relative pl-4 border-l-2 border-dashed border-slate-300 dark:border-slate-700 ml-2 space-y-6">
                    <div className="relative">
                      <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-primary ring-4 ring-white dark:ring-surface-dark"></div>
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white uppercase">{ride.from}</p>
                          <p className="text-xs text-slate-500">Pickup Details TBD</p>
                        </div>
                        <span className="text-sm font-medium text-slate-400">{ride.time}</span>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-slate-400 dark:bg-slate-600 ring-4 ring-white dark:ring-surface-dark"></div>
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white uppercase">{ride.to}</p>
                          <p className="text-xs text-slate-500">Dropoff Details TBD</p>
                        </div>
                        <span className="text-sm font-medium text-slate-400">Est. Arrival</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-50 dark:bg-background-dark p-6 md:w-48 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800">
                  <div className="space-y-3">
                    <div className="flex justify-between md:flex-col md:space-y-1">
                      <span className="text-xs font-semibold text-slate-500 uppercase">Date</span>
                      <span className="text-sm font-medium text-slate-900 dark:text-slate-200">{formatDate(ride.date)}</span>
                    </div>
                    <div className="flex justify-between md:flex-col md:space-y-1">
                      <span className="text-xs font-semibold text-slate-500 uppercase">Availability</span>
                      
                      {ride.status === 'Full' ? (
                        <span className="text-xs text-slate-500 font-bold uppercase tracking-wider bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded inline-block w-fit">Full</span>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-green-500 font-bold">{ride.passengers} seat(s) left</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {ride.status === 'Full' ? (
                     <button className="w-full mt-4 bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 text-sm font-bold py-2 rounded-lg cursor-not-allowed" disabled>
                        Booking Closed
                     </button>
                  ) : requestedRides.includes(ride._id) ? (
                     <button className="w-full mt-4 bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 text-sm font-bold py-2 rounded-lg cursor-not-allowed flex items-center justify-center gap-1" disabled>
                        <span className="material-icons text-sm">check_circle</span> Requested
                     </button>
                  ) : (
                     <button 
                       disabled={bookingLoading === ride._id}
                       onClick={() => handleBookRide(ride._id)}
                       className="w-full mt-4 bg-primary text-white text-sm font-bold py-2 rounded-lg hover:bg-blue-600 transition-colors shadow-md shadow-primary/20 disabled:opacity-70 flex justify-center items-center gap-2">
                        {bookingLoading === ride._id ? <><span className="material-icons animate-spin text-sm">autorenew</span> Sending...</> : 'Book Now'}
                     </button>
                  )}
                </div>
              </div>
            ))}

          </div>
        </div>
      </main>
      
      {/* Right Notification Sidebar */}
      <aside className="w-full md:w-80 flex-shrink-0 bg-white dark:bg-surface-dark border-l border-slate-200 dark:border-slate-800 h-[300px] md:h-screen fixed bottom-0 md:relative z-10 md:flex flex-col hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Live Updates</h2>
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
          <div className="relative bg-slate-50 dark:bg-background-dark p-4 rounded-xl border border-slate-100 dark:border-slate-700">
            <div className="flex gap-3">
              <div className="mt-1 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                <span className="material-icons text-sm">add_alert</span>
              </div>
              <div>
                <p className="text-sm text-slate-800 dark:text-slate-200 font-semibold leading-tight mb-1">Looking for a ride?</p>
                <p className="text-xs text-slate-500 leading-snug">Rides update continuously. Stay connected!</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Extracted Profile Settings Modal */}
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />

    </div>
  );
}
