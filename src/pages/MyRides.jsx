import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProfileModal from '../components/ProfileModal';

export default function MyRides() {
  const [myRides, setMyRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Dropdown and modal states
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [editingRide, setEditingRide] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  // Edit Form State
  const [editFormData, setEditFormData] = useState({
    from: '',
    to: '',
    date: '',
    time: '',
    passengers: 3,
    price: '',
    preferences: {
      smoking: false,
      pets: false,
      music: false
    }
  });

  const fetchMyRides = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('User not authenticated. Please log in.');
        setLoading(false);
        return;
      }

      const response = await fetch('/api/rides/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      if (data.success) {
        setMyRides(data.data);
      } else {
        setError(data.error || 'Failed to fetch rides.');
      }
    } catch (err) {
      setError('Network error. Could not load rides.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyRides();
  }, []);

  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getFormatDateForInput = (dateString) => {
    // Convert to YYYY-MM-DD for HTML5 date input
    const d = new Date(dateString);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
  };

  const toggleDropdown = (id) => {
    if (openDropdownId === id) {
      setOpenDropdownId(null);
    } else {
      setOpenDropdownId(id);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this ride? This action cannot be undone.")) return;
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/rides/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      
      if (data.success) {
        // Remove from UI without refresh
        setMyRides(prev => prev.filter(ride => ride._id !== id));
        setOpenDropdownId(null);
      } else {
        alert(data.error || 'Failed to delete ride.');
      }
    } catch (err) {
      alert('Network error. Could not delete ride.');
    }
  };

  const openEdit = (ride) => {
    setEditingRide(ride);
    setEditFormData({
      from: ride.from,
      to: ride.to,
      date: getFormatDateForInput(ride.date),
      time: ride.time,
      passengers: ride.passengers,
      price: ride.price,
      preferences: {
        smoking: ride.preferences?.smoking || false,
        pets: ride.preferences?.pets || false,
        music: ride.preferences?.music || false
      }
    });
    setOpenDropdownId(null); // close dropdown
  };

  const closeEdit = () => {
    setEditingRide(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEditPreference = (pref) => {
    setEditFormData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [pref]: !prev.preferences[pref]
      }
    }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const token = localStorage.getItem('token');
      const payload = {
        ...editFormData,
        price: parseFloat(editFormData.price)
      };

      const response = await fetch(`/api/rides/${editingRide._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      if (data.success) {
        // Update local state smoothly
        setMyRides(prev => prev.map(ride => ride._id === editingRide._id ? data.data : ride));
        closeEdit();
      } else {
        alert(data.error || 'Failed to update ride.');
      }
    } catch (err) {
      alert('A network error occurred. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 font-display min-h-screen flex flex-col relative">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white">
                <span className="material-icons text-lg">directions_car</span>
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">SmartRide</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link className="px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors" to="/dashboard">Find a Ride</Link>
              <Link className="px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors" to="/create-ride">Offer a Ride</Link>
              <Link className="text-primary font-semibold px-3 py-2 text-sm transition-colors border-b-2 border-primary" to="/rides">My Rides</Link>
              <Link className="px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors" to="/requests">Inbox</Link>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsProfileOpen(true)}
                className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border border-slate-300 dark:border-slate-600 hover:border-primary transition-colors outline-none focus:outline-none">
                <img alt="User Avatar" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXk0l4ohb0UlStnega0LRk1iDzs699MtsLeI9uhQDZ9X0XVz1S4BmNRG4pxHyQC7-RvpTE9Buvw9ORDdwzhJeiMOV3OtGyLNywqpvjxPl3Vep6L5ooDKazp3DlC8jvPPfjAsiOhNjEtNIdsqzXfgdTPcdUiSKvvdnLbNWyLM-IQbxCjvrGDL35_YKh0g_KncWfDKf-KL9MSxbGkrMARwSjTQRg5WVx_pKbIsQSDoN928ZSf1dAtrYPR5iJ8aopbTCPBQW2Y9KMJqE" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      {/* Main Content */}
      <main className="flex-grow py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Rides &amp; Bookings</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your upcoming trips and driving schedule. You have {myRides.length} listed.</p>
          </div>
          <Link to="/create-ride" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary hover:bg-blue-600 text-white font-medium rounded-lg transition-colors shadow-lg shadow-primary/25">
            <span className="material-icons text-sm">add</span>
            Create New Ride
          </Link>
        </div>
        
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8 border-b border-slate-200 dark:border-slate-800 pb-1">
          <div className="flex gap-6 relative">
            <button className="group relative pb-3 text-primary font-semibold">
              Rides I'm Driving
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full"></span>
            </button>
          </div>
        </div>

        {loading ? (
           <div className="flex justify-center my-10 text-slate-500">
             <span className="material-icons animate-spin text-3xl text-primary">autorenew</span>
           </div>
        ) : error ? (
           <div className="p-4 bg-red-100 text-red-700 rounded-lg">{error}</div>
        ) : myRides.length === 0 ? (
           <div className="flex flex-col items-center justify-center my-10 text-slate-500 bg-white dark:bg-surface-dark border p-12 rounded-2xl dark:border-slate-800">
             <span className="material-icons text-6xl text-slate-300 dark:text-slate-700 mb-4">directions_car</span>
             <h3 className="text-xl font-bold text-slate-700 dark:text-white mb-2">You haven't posted any rides yet</h3>
             <p className="mb-4">Offer a ride to split your travel costs.</p>
             <Link to="/create-ride" className="px-4 py-2 bg-primary text-white rounded shadow">Post Your First Ride</Link>
           </div>
        ) : (
          <div className="space-y-4">
            {myRides.map(ride => {
                const day = new Date(ride.date).getDate();
                const month = new Date(ride.date).toLocaleString('default', { month: 'short' });
                const isCompleted = ride.status === 'Completed';

                return (
                  <div key={ride._id} className={`group bg-white dark:bg-surface-dark rounded-xl p-5 border border-slate-200 dark:border-slate-800 hover:border-primary/40 transition-all hover:shadow-lg ${isCompleted ? 'opacity-60 grayscale' : ''}`}>
                    <div className="flex flex-col lg:flex-row gap-6">
                      <div className="flex lg:flex-col items-center lg:items-start lg:justify-center gap-2 lg:gap-1 lg:w-32 lg:border-r border-slate-100 dark:border-slate-700/50 pr-4">
                        <span className="text-3xl font-bold text-slate-900 dark:text-white">{day}</span>
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold uppercase text-slate-500 dark:text-slate-400">{month}</span>
                          <span className="text-sm text-slate-400 dark:text-slate-500">{ride.time}</span>
                        </div>
                      </div>
                      
                      <div className="flex-grow flex flex-col justify-center">
                        <div className="relative pl-6 space-y-6">
                          <div className="absolute left-[7px] top-2 bottom-4 w-0.5 bg-slate-200 dark:bg-slate-700"></div>
                          <div className="relative">
                            <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full border-2 border-primary bg-white dark:bg-surface-dark box-content"></div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none uppercase">{ride.from}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Departure</p>
                          </div>
                          <div className="relative">
                            <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-primary border-2 border-primary box-content"></div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none uppercase">{ride.to}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Destination</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row lg:flex-col justify-between lg:justify-center items-start lg:items-end gap-4 lg:pl-6 lg:border-l border-slate-100 dark:border-slate-700/50 min-w-[200px]">
                        <div className="flex items-center gap-2 self-start lg:self-end">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${isCompleted ? 'bg-slate-100 dark:bg-slate-800 text-slate-600' : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'}`}>
                            {!isCompleted && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>}
                            {ride.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300 self-start lg:self-end">
                          <span className="font-semibold">{ride.passengers} seats offered</span>
                        </div>
                        <div className="flex items-center gap-3 w-full sm:w-auto mt-2 sm:mt-0 lg:mt-2">
                          <span className="text-xl font-bold text-slate-900 dark:text-white mr-auto sm:mr-0 lg:mr-2">RS {ride.price}/-</span>
                          
                          {/* Manage Dropdown */}
                          <div className="relative">
                            <button 
                              onClick={() => toggleDropdown(ride._id)}
                              className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors flex items-center gap-1">
                              Manage <span className="material-icons text-sm">expand_more</span>
                            </button>
                            
                            {openDropdownId === ride._id && (
                              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg z-50 overflow-hidden">
                                <button onClick={() => openEdit(ride)} className="w-full text-left px-4 py-3 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex items-center gap-2">
                                  <span className="material-icons text-sm text-primary">edit</span> Edit Details
                                </button>
                                <button onClick={() => handleDelete(ride._id)} className="w-full text-left px-4 py-3 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors flex items-center gap-2 border-t border-slate-100 dark:border-slate-800">
                                  <span className="material-icons text-sm text-red-500">delete</span> Delete Ride
                                </button>
                              </div>
                            )}
                            
                            {/* Invisible overlay to close dropdown if clicked outside */}
                            {openDropdownId === ride._id && (
                               <div className="fixed inset-0 z-40" onClick={() => setOpenDropdownId(null)}></div>
                            )}
                          </div>

                        </div>
                      </div>
                    </div>
                  </div>
                );
            })}
          </div>
        )}
      </main>

      {/* Edit Ride Modal */}
      {editingRide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeEdit}></div>
          <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-2xl w-full max-w-2xl z-10 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Edit Ride Details</h2>
              <button onClick={closeEdit} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                <span className="material-icons">close</span>
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto custom-scrollbar">
              <form id="editRideForm" onSubmit={handleEditSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5" htmlFor="from">From</label>
                    <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 px-4 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white"
                      id="from" name="from" type="text" required
                      value={editFormData.from} onChange={handleEditChange} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5" htmlFor="to">To</label>
                    <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 px-4 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white"
                      id="to" name="to" type="text" required
                      value={editFormData.to} onChange={handleEditChange} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Date</label>
                    <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 px-4 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white [color-scheme:dark]"
                      type="date" name="date" required
                      value={editFormData.date} onChange={handleEditChange} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Time</label>
                    <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 px-4 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white [color-scheme:dark]"
                      type="time" name="time" required
                      value={editFormData.time} onChange={handleEditChange} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Passengers</label>
                    <div className="flex items-center bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg p-1">
                      <button type="button" onClick={() => editFormData.passengers > 1 && setEditFormData(p => ({...p, passengers: p.passengers - 1}))} className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500">
                        <span className="material-icons text-sm">remove</span>
                      </button>
                      <input className="w-full text-center bg-transparent border-none font-semibold focus:ring-0 p-0 text-slate-900 dark:text-white" readOnly value={editFormData.passengers} />
                      <button type="button" onClick={() => editFormData.passengers < 10 && setEditFormData(p => ({...p, passengers: p.passengers + 1}))} className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500">
                        <span className="material-icons text-sm">add</span>
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Price (RS)</label>
                    <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 px-4 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white font-semibold"
                      type="number" name="price" required min="1" step="any"
                      value={editFormData.price} onChange={handleEditChange} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">Preferences</label>
                  <div className="flex flex-wrap gap-2">
                    <label className="cursor-pointer">
                      <input checked={!editFormData.preferences.smoking} onChange={() => handleEditPreference('smoking')} className="peer sr-only" type="checkbox" />
                      <span className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-background-dark text-slate-500 peer-checked:bg-primary/20 peer-checked:text-primary peer-checked:border-primary/50 transition-all flex items-center gap-1">
                        <span className="material-icons text-[14px]">smoke_free</span> No Smoking
                      </span>
                    </label>
                    <label className="cursor-pointer">
                      <input checked={editFormData.preferences.pets} onChange={() => handleEditPreference('pets')} className="peer sr-only" type="checkbox" />
                      <span className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-background-dark text-slate-500 peer-checked:bg-primary/20 peer-checked:text-primary peer-checked:border-primary/50 transition-all flex items-center gap-1">
                        <span className="material-icons text-[14px]">pets</span> Pets Allowed
                      </span>
                    </label>
                    <label className="cursor-pointer">
                      <input checked={editFormData.preferences.music} onChange={() => handleEditPreference('music')} className="peer sr-only" type="checkbox" />
                      <span className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-background-dark text-slate-500 peer-checked:bg-primary/20 peer-checked:text-primary peer-checked:border-primary/50 transition-all flex items-center gap-1">
                        <span className="material-icons text-[14px]">music_note</span> Music
                      </span>
                    </label>
                  </div>
                </div>
              </form>
            </div>
            
            <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-background-dark flex justify-end gap-3 rounded-b-2xl">
              <button 
                type="button" 
                onClick={closeEdit} 
                className="px-5 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors">
                Cancel
              </button>
              <button 
                type="submit" 
                form="editRideForm" 
                disabled={isSaving}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-blue-600 rounded-lg transition-colors shadow-md shadow-primary/20 disabled:opacity-70 flex items-center gap-2">
                {isSaving ? <><span className="material-icons text-sm animate-spin">autorenew</span> Saving...</> : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Extracted Profile Settings Modal */}
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />

    </div>
  );
}
