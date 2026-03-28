import React, { useState, useEffect } from 'react';

export default function ProfileModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [initLoading, setInitLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      fetchProfile();
      setError(null);
      setSuccessMsg('');
      setFormData(prev => ({ ...prev, password: '' })); // reset password box
    }
  }, [isOpen]);

  const fetchProfile = async () => {
    setInitLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/auth/profile', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setFormData(prev => ({
          ...prev,
          username: data.data.username || '',
          email: data.data.email || '',
          phone: data.data.phone || ''
        }));
      } else {
        setError('Failed to load profile data.');
      }
    } catch(err) {
      setError('Network error loading profile.');
    } finally {
      setInitLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMsg('');

    try {
      const token = localStorage.getItem('token');
      const payload = {
        username: formData.username,
        email: formData.email,
        phone: formData.phone
      };

      if (formData.password.trim() !== '') {
        payload.password = formData.password;
      }

      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (data.success) {
        setSuccessMsg('Profile updated successfully!');
        
        // Update user storage cache locally
        const currentUser = JSON.parse(localStorage.getItem('user'));
        localStorage.setItem('user', JSON.stringify({
          ...currentUser,
          username: data.data.username,
          email: data.data.email
        }));
        
        setFormData(prev => ({ ...prev, password: '' }));
      } else {
        setError(data.error || 'Failed to update profile.');
      }
    } catch(err) {
      setError('Network error updating profile.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-2xl w-full max-w-md z-10 overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-surface-dark/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              {formData.username ? formData.username.charAt(0).toUpperCase() : 'U'}
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Your Profile</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
            <span className="material-icons text-lg">close</span>
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto">
          {initLoading ? (
            <div className="flex justify-center my-8 text-primary">
              <span className="material-icons animate-spin text-3xl">autorenew</span>
            </div>
          ) : (
            <form id="profileForm" onSubmit={handleSubmit} className="space-y-5">
              
              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-lg text-sm border border-red-200 dark:border-red-900/50">
                  {error}
                </div>
              )}
              {successMsg && (
                <div className="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 p-3 rounded-lg text-sm border border-green-200 dark:border-green-900/50">
                  {successMsg}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5" htmlFor="username">Username</label>
                <div className="relative">
                  <span className="material-icons absolute left-3 top-2.5 text-slate-400 text-lg">person</span>
                  <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white"
                    id="username" name="username" type="text" required
                    value={formData.username} onChange={handleChange} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5" htmlFor="email">Email Address</label>
                <div className="relative">
                  <span className="material-icons absolute left-3 top-2.5 text-slate-400 text-lg">email</span>
                  <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white"
                    id="email" name="email" type="email" required
                    value={formData.email} onChange={handleChange} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5" htmlFor="phone">Phone Number</label>
                <div className="relative">
                  <span className="material-icons absolute left-3 top-2.5 text-slate-400 text-lg">phone</span>
                  <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white"
                    id="phone" name="phone" type="tel" required placeholder="+91 9876543210"
                    value={formData.phone} onChange={handleChange} />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5" htmlFor="password">Change Password <span className="text-slate-400 lowercase normal-case text-[10px]">(Optional)</span></label>
                <div className="relative">
                  <span className="material-icons absolute left-3 top-2.5 text-slate-400 text-lg">lock</span>
                  <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white placeholder-slate-400"
                    id="password" name="password" type="password" minLength="6"
                    placeholder="Enter new password"
                    value={formData.password} onChange={handleChange} />
                </div>
                <p className="text-[10px] text-slate-500 mt-1 ml-1">Leave blank to keep your current password.</p>
              </div>

            </form>
          )}
        </div>
        
        <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-surface-dark/50 flex justify-end gap-3 rounded-b-2xl">
          <button 
            type="button" 
            onClick={onClose} 
            className="px-5 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors">
            Close
          </button>
          <button 
            type="submit" 
            form="profileForm" 
            disabled={loading || initLoading}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-blue-600 rounded-lg transition-colors shadow-md shadow-primary/20 disabled:opacity-70 flex items-center gap-2">
            {loading ? <><span className="material-icons text-sm animate-spin">autorenew</span> Updating...</> : 'Update Details'}
          </button>
        </div>
      </div>
    </div>
  );
}
