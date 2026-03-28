import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProfileModal from '../components/ProfileModal';

export default function Requests() {
  const [requests, setRequests] = useState({ received: [], sent: [] });
  const [activeTab, setActiveTab] = useState('received'); // 'received' or 'sent'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await fetch('/api/bookings/inbox', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setRequests(data.data);
      } else {
        setError(data.error || 'Failed to fetch requests');
      }
    } catch (err) {
      setError('A network error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRespond = async (bookingId, status) => {
    setActionLoading(bookingId);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/bookings/${bookingId}/respond`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      const data = await response.json();
      
      if (data.success) {
        // Update local state securely!
        setRequests(prev => ({
          ...prev,
          received: prev.received.map(req => 
            req._id === bookingId ? { ...req, status: data.data.status } : req
          )
        }));
      } else {
        alert(data.error || 'Operation failed');
      }
    } catch (err) {
      alert('Network error trying to respond.');
    } finally {
      setActionLoading(null);
    }
  };

  const renderReceivedRequests = () => {
    if (requests.received.length === 0) {
      return (
        <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center">
           <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
              <span className="material-icons text-4xl text-slate-400">inbox_download</span>
           </div>
           <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No Received Requests</h3>
           <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">When passengers request to join rides you have created, they will comfortably appear right here.</p>
        </div>
      );
    }
    
    return (
      <div className="grid gap-4">
        {requests.received.map((request) => (
          <div key={request._id} className="bg-surface-light dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:shadow-md">
            
            <div className="flex items-start gap-4 flex-1">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xl shrink-0">
                {request.passenger.username.charAt(0).toUpperCase()}
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white capitalize mb-1">{request.passenger.username}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Wants to join your ride: <span className="font-semibold text-slate-700 dark:text-slate-200">{request.ride.from} &rarr; {request.ride.to}</span></p>
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
                  <span className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md"><span className="material-icons text-[14px]">calendar_today</span> {new Date(request.ride.date).toLocaleDateString()}</span>
                  <span className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md"><span className="material-icons text-[14px]">schedule</span> {request.ride.time}</span>
                  <span className="flex items-center gap-1 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 px-2 py-1 rounded-md">RS {request.ride.price}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 md:w-auto w-full pt-4 md:pt-0 border-t md:border-0 border-slate-100 dark:border-slate-800">
              {request.status === 'Pending' ? (
                 <>
                    <button 
                      disabled={actionLoading === request._id}
                      onClick={() => handleRespond(request._id, 'Rejected')}
                      className="flex-1 md:flex-none px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded-lg text-sm font-bold transition-colors disabled:opacity-50">
                      Decline
                    </button>
                    <button 
                      disabled={actionLoading === request._id}
                      onClick={() => handleRespond(request._id, 'Accepted')}
                      className="flex-1 md:flex-none px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20 rounded-lg text-sm font-bold transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                      {actionLoading === request._id ? <span className="material-icons animate-spin text-sm">autorenew</span> : <span className="material-icons text-sm">check</span>} Approve
                    </button>
                 </>
              ) : request.status === 'Accepted' ? (
                 <div className="px-4 py-3 bg-emerald-50 border border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-800 rounded-lg flex flex-col items-center justify-center w-full md:w-auto min-w-[14rem]">
                    <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1 mb-1"><span className="material-icons text-xs">check_circle</span> APPROVED</span>
                    <span className="text-slate-700 dark:text-slate-300 text-sm font-bold">Passenger: {request.passenger.phone || 'No phone'}</span>
                 </div>
              ) : (
                 <div className="px-5 py-3 bg-slate-100 border border-slate-200 text-slate-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 rounded-lg text-sm font-bold flex flex-col items-center justify-center w-full md:w-auto">
                    <span className="flex items-center gap-1"><span className="material-icons text-sm">cancel</span> DECLINED</span>
                 </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderSentRequests = () => {
    if (requests.sent.length === 0) {
      return (
        <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center">
           <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
              <span className="material-icons text-4xl text-slate-400">outbox</span>
           </div>
           <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No Sent Requests</h3>
           <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">Whenever you find a ride and click "Book Now", your booking status will appear here exactly.</p>
        </div>
      );
    }
    
    return (
      <div className="grid gap-4">
        {requests.sent.map((request) => (
          <div key={request._id} className="bg-surface-light dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:shadow-md">
            
            <div className="flex items-start gap-4 flex-1">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center font-bold text-xl shrink-0">
                {request.ride.creator.username.charAt(0).toUpperCase()}
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white capitalize mb-1">Driver: {request.ride.creator.username}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">You requested to join: <span className="font-semibold text-slate-700 dark:text-slate-200">{request.ride.from} &rarr; {request.ride.to}</span></p>
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
                  <span className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md"><span className="material-icons text-[14px]">calendar_today</span> {new Date(request.ride.date).toLocaleDateString()}</span>
                  <span className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md"><span className="material-icons text-[14px]">schedule</span> {request.ride.time}</span>
                  <span className="flex items-center gap-1 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 px-2 py-1 rounded-md">RS {request.ride.price}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 md:w-auto w-full pt-4 md:pt-0 border-t md:border-0 border-slate-100 dark:border-slate-800">
              {request.status === 'Pending' ? (
                 <div className="px-5 py-3 bg-amber-50 border border-amber-200 text-amber-600 dark:bg-amber-900/10 dark:border-amber-800 dark:text-amber-400 rounded-lg text-sm font-bold flex flex-col items-center justify-center w-full md:w-auto min-w-[12rem]">
                    <span className="flex items-center gap-1"><span className="material-icons text-sm animate-pulse">hourglass_empty</span> PENDING APPROVAL</span>
                 </div>
              ) : request.status === 'Accepted' ? (
                 <div className="px-4 py-3 bg-emerald-50 border border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-800 rounded-lg flex flex-col items-center justify-center w-full md:w-auto min-w-[14rem]">
                    <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1 mb-1"><span className="material-icons text-xs">check_circle</span> APPROVED</span>
                    <span className="text-slate-700 dark:text-slate-300 text-sm font-bold">Driver: {request.ride.creator.phone || 'No phone'}</span>
                 </div>
              ) : (
                 <div className="px-5 py-3 bg-slate-100 border border-slate-200 text-slate-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 rounded-lg text-sm font-bold flex flex-col items-center justify-center w-full md:w-auto min-w-[12rem]">
                    <span className="flex items-center gap-1"><span className="material-icons text-sm">cancel</span> DECLINED</span>
                 </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen flex flex-col transition-colors duration-300">
      
      {/* Navbar exactly matching CreateRide / MyRides */}
      <nav className="sticky top-0 z-50 bg-surface-light dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800/60 backdrop-blur-md bg-opacity-90 dark:bg-opacity-90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-500 ease-in-out -translate-x-full"></div>
                S
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">SmartRide</span>
            </Link>
            <div className="hidden md:flex space-x-1 lg:space-x-8">
              <Link className="px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors" to="/dashboard">Find a Ride</Link>
              <Link className="px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors" to="/create-ride">Offer a Ride</Link>
              <Link className="px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors" to="/rides">My Rides</Link>
              <Link className="px-3 py-2 text-sm font-semibold text-primary border-b-2 border-primary transition-colors" to="/requests">Inbox</Link>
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

      <main className="flex-grow max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 animate-fade-in-up">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-2">
              Messages & Inbox
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base font-medium max-w-2xl">
              Track your sent requests to join rides or manage incoming requests for rides you've published.
            </p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-slate-100 dark:bg-slate-800/50 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 mb-8 max-w-md w-full">
          <button
            onClick={() => setActiveTab('received')}
            className={`flex-1 py-2.5 px-4 text-sm font-bold rounded-lg transition-all ${activeTab === 'received' ? 'bg-white dark:bg-surface-dark text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-slate-700' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Received ({requests.received?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('sent')}
            className={`flex-1 py-2.5 px-4 text-sm font-bold rounded-lg transition-all ${activeTab === 'sent' ? 'bg-white dark:bg-surface-dark text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-slate-700' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Sent ({requests.sent?.length || 0})
          </button>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 p-4 rounded-xl shadow-sm flex items-start gap-3">
             <span className="material-icons text-xl relative top-0.5">error_outline</span>
             <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
             <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          activeTab === 'received' ? renderReceivedRequests() : renderSentRequests()
        )}
      </main>

      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
    </div>
  );
}
