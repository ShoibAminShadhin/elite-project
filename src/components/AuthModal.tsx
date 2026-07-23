import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  Phone,
  Mail,
  Lock,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Package,
  LogOut,
  Sparkles,
  ArrowRight,
  Truck,
  Building2,
  KeyRound
} from 'lucide-react';
import { User as UserType, Order } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserType | null;
  onLoginSuccess: (user: UserType) => void;
  onLogout: () => void;
  onOpenTrackingWithCode?: (code: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLoginSuccess,
  onLogout,
  onOpenTrackingWithCode,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'login' | 'register' | 'profile'>(
    currentUser ? 'profile' : 'login'
  );

  // Login form state
  const [identifier, setIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Register form state
  const [regData, setRegData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    cityDivision: 'Dhaka Division',
    district: 'Dhaka',
    password: '',
  });
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState('');

  // User past orders
  const [userOrders, setUserOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setActiveTab('profile');
      fetchUserOrders(currentUser.phone);
    } else {
      setActiveTab('login');
    }
  }, [currentUser]);

  const fetchUserOrders = async (phone: string) => {
    setOrdersLoading(true);
    try {
      const res = await fetch(`/api/orders/lookup?phone=${encodeURIComponent(phone)}`);
      const data = await res.json();
      if (data.success && data.orders) {
        setUserOrders(data.orders);
      }
    } catch (err) {
      console.error('Failed to fetch user orders', err);
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setLoginError('Please enter your mobile number or email address');
      return;
    }

    setLoginLoading(true);
    setLoginError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password: loginPassword }),
      });
      const data = await res.json();

      if (data.success && data.user) {
        onLoginSuccess(data.user);
        setActiveTab('profile');
      } else {
        setLoginError(data.message || 'Login failed. Please check credentials.');
      }
    } catch (err: any) {
      setLoginError('Server error. Please try again.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoginLoading(true);
    setLoginError('');
    try {
      const res = await fetch('/api/auth/demo');
      const data = await res.json();
      if (data.success && data.user) {
        onLoginSuccess(data.user);
        setActiveTab('profile');
      }
    } catch (err) {
      setLoginError('Failed demo login.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regData.fullName.trim() || !regData.phone.trim()) {
      setRegError('Full Name and Mobile Number are required.');
      return;
    }

    setRegLoading(true);
    setRegError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(regData),
      });
      const data = await res.json();

      if (data.success && data.user) {
        onLoginSuccess(data.user);
        setActiveTab('profile');
      } else {
        setRegError(data.message || 'Registration failed.');
      }
    } catch (err: any) {
      setRegError('Server error during registration.');
    } finally {
      setRegLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white border border-gray-200 rounded-3xl shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col text-gray-900">
        
        {/* Top Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white shadow-sm flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-gray-900 font-sans">
                {currentUser ? `Welcome back, ${currentUser.fullName.split(' ')[0]}!` : 'Customer Login'}
              </h2>
              <p className="text-xs text-gray-500 font-medium">
                {currentUser ? 'Manage orders, addresses & quick buy' : 'Sign in for fast 1-click product purchase'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-gray-500 hover:text-gray-900 rounded-full bg-gray-200/80 hover:bg-gray-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auth Navigation Tabs */}
        {!currentUser && (
          <div className="flex border-b border-gray-200 bg-gray-100/60 p-1">
            <button
              onClick={() => { setActiveTab('login'); setLoginError(''); }}
              className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'login'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setActiveTab('register'); setRegError(''); }}
              className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'register'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Create Account
            </button>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">

          {/* 1. LOGIN TAB */}
          {activeTab === 'login' && !currentUser && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {loginError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-600 p-3 rounded-2xl text-xs font-semibold">
                  {loginError}
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Mobile Number (BD +880) or Email *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="e.g. +8801711223344 or name@example.com"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className="w-full bg-gray-50 text-gray-900 placeholder-gray-400 text-xs rounded-xl pl-9 pr-3 py-3 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                  />
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Password (Optional for Demo)
                </label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-gray-50 text-gray-900 placeholder-gray-400 text-xs rounded-xl pl-9 pr-3 py-3 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                  />
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-full shadow-sm flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
              >
                {loginLoading ? 'Signing in...' : 'Sign In & Buy Fast'}
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="flex-shrink mx-3 text-[11px] text-gray-400 font-semibold uppercase">Or Instant Access</span>
                <div className="flex-grow border-t border-gray-200"></div>
              </div>

              {/* Instant 1-Click Demo Login */}
              <button
                type="button"
                onClick={handleDemoLogin}
                className="w-full py-3 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-xs rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>1-Click Demo Login (Pre-filled Dhaka Profile)</span>
              </button>
            </form>
          )}

          {/* 2. REGISTER TAB */}
          {activeTab === 'register' && !currentUser && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              {regError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-600 p-3 rounded-2xl text-xs font-semibold">
                  {regError}
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Full Name *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tanvir Hossain"
                    value={regData.fullName}
                    onChange={(e) => setRegData({ ...regData, fullName: e.target.value })}
                    className="w-full bg-gray-50 text-gray-900 placeholder-gray-400 text-xs rounded-xl pl-9 pr-3 py-2.5 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                  />
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Mobile Number (BD) *</label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      placeholder="+880 1700-000000"
                      value={regData.phone}
                      onChange={(e) => setRegData({ ...regData, phone: e.target.value })}
                      className="w-full bg-gray-50 text-gray-900 placeholder-gray-400 text-xs rounded-xl pl-9 pr-3 py-2.5 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                    />
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="tanvir@example.com"
                      value={regData.email}
                      onChange={(e) => setRegData({ ...regData, email: e.target.value })}
                      className="w-full bg-gray-50 text-gray-900 placeholder-gray-400 text-xs rounded-xl pl-9 pr-3 py-2.5 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                    />
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Default Shipping Address</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="House No, Road No, Area"
                    value={regData.address}
                    onChange={(e) => setRegData({ ...regData, address: e.target.value })}
                    className="w-full bg-gray-50 text-gray-900 placeholder-gray-400 text-xs rounded-xl pl-9 pr-3 py-2.5 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                  />
                  <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Division</label>
                  <select
                    value={regData.cityDivision}
                    onChange={(e) => setRegData({ ...regData, cityDivision: e.target.value })}
                    className="w-full bg-gray-50 text-gray-900 text-xs rounded-xl p-2.5 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                  >
                    <option value="Dhaka Division">Dhaka Division</option>
                    <option value="Chittagong Division">Chittagong Division</option>
                    <option value="Sylhet Division">Sylhet Division</option>
                    <option value="Rajshahi Division">Rajshahi Division</option>
                    <option value="Khulna Division">Khulna Division</option>
                    <option value="Barisal Division">Barisal Division</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">District / City</label>
                  <input
                    type="text"
                    placeholder="e.g. Dhaka"
                    value={regData.district}
                    onChange={(e) => setRegData({ ...regData, district: e.target.value })}
                    className="w-full bg-gray-50 text-gray-900 text-xs rounded-xl p-2.5 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={regLoading}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-full shadow-sm flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
              >
                {regLoading ? 'Creating Account...' : 'Complete Registration'}
              </button>
            </form>
          )}

          {/* 3. USER PROFILE & ORDERS TAB (WHEN LOGGED IN) */}
          {currentUser && (
            <div className="space-y-5">
              {/* Profile Card */}
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-extrabold flex items-center justify-center text-lg shadow-sm">
                      {currentUser.fullName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-extrabold text-base text-gray-900">{currentUser.fullName}</div>
                      <div className="text-xs text-blue-600 font-semibold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Verified Elite Customer</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={onLogout}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl transition-colors flex items-center gap-1 text-xs font-bold"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="bg-white p-2.5 rounded-xl border border-gray-200/80">
                    <span className="text-gray-400 text-[10px] uppercase font-semibold block">Mobile Number</span>
                    <span className="font-bold text-gray-900">{currentUser.phone}</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-gray-200/80">
                    <span className="text-gray-400 text-[10px] uppercase font-semibold block">Email Address</span>
                    <span className="font-bold text-gray-900 truncate block">{currentUser.email || 'N/A'}</span>
                  </div>
                  <div className="sm:col-span-2 bg-white p-2.5 rounded-xl border border-gray-200/80">
                    <span className="text-gray-400 text-[10px] uppercase font-semibold block">Saved Shipping Address</span>
                    <span className="font-medium text-gray-800">{currentUser.address}, {currentUser.district}, {currentUser.cityDivision}</span>
                  </div>
                </div>
              </div>

              {/* My Orders Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                    <Package className="w-4 h-4 text-blue-600" /> My Order History
                  </h3>
                  <span className="text-xs text-gray-500 font-medium">{userOrders.length} Orders</span>
                </div>

                {ordersLoading ? (
                  <div className="p-6 text-center text-xs text-gray-500 bg-gray-50 rounded-2xl border border-gray-200">
                    Loading your orders...
                  </div>
                ) : userOrders.length === 0 ? (
                  <div className="p-6 text-center text-xs text-gray-500 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                    <p className="font-medium">You haven't placed any orders with this phone number yet.</p>
                    <p className="text-[11px] text-gray-400">Items you purchase will be auto-linked to your profile!</p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {userOrders.map((ord) => (
                      <div key={ord.id} className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 flex items-center justify-between gap-3 hover:border-blue-300 transition-all">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-blue-600 text-xs">{ord.id}</span>
                            <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold px-2 py-0.5 rounded-full">
                              {ord.orderStatus}
                            </span>
                          </div>
                          <div className="text-[11px] text-gray-600 font-medium mt-1">
                            {ord.items.length} Product(s) • ৳{ord.totalAmount.toLocaleString()} BDT
                          </div>
                          <div className="text-[10px] text-gray-400">
                            {new Date(ord.createdAt).toLocaleDateString()}
                          </div>
                        </div>

                        {onOpenTrackingWithCode && (
                          <button
                            onClick={() => {
                              onClose();
                              onOpenTrackingWithCode(ord.id);
                            }}
                            className="bg-white hover:bg-blue-50 text-blue-600 border border-blue-200 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition-colors shadow-sm shrink-0"
                          >
                            <Truck className="w-3.5 h-3.5" /> Track
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Security Notice */}
        <div className="p-3 bg-gray-50 border-t border-gray-200 text-center text-[11px] text-gray-500 font-medium flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Your data is protected with 256-bit SSL encryption • Official Dazzle BD Tech Store</span>
        </div>

      </div>
    </div>
  );
};
