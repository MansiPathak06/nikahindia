'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`, { 
        withCredentials: true
      });
      setUsers(response.data);
    } catch (err) {
      console.error('Admin error:', err.response?.data || err.message);
      alert('Access denied - Admin login required');
      router.push('/login');
    }
    setLoading(false);
  };

  const toggleApproval = async (id, currentStatus) => {
    try {
      await axios.put(`/api/admin/users/${id}/approve`, { 
        approved: !currentStatus 
      }, { 
        withCredentials: true 
      });
      fetchUsers();
    } catch (err) {
      console.error('Toggle error:', err.response?.data || err.message);
      alert('Error updating approval status');
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/logout`, {}, { withCredentials: true });
      Cookies.remove('token');
      localStorage.removeItem('userRole');
      router.push('/login');
      router.refresh();
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  // NEW: Open user details modal
  const openUserDetails = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  // NEW: Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-emerald-200 border-t-emerald-800 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm text-emerald-900 font-medium">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header with Logout */}
        <div className="flex justify-between items-center mb-8 pb-4 border-b-2 border-emerald-200">
          <div>
            <h1 className="text-2xl font-bold text-emerald-900 mb-1">
              Admin Dashboard
            </h1>
            <p className="text-sm text-emerald-700">Manage user approvals and profiles</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Link 
              href="/profiles" 
              className="bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
             View Public Profiles
            </Link>
            
            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-5 rounded-lg shadow border border-emerald-200">
            <div className="text-2xl font-bold text-emerald-900">{users.filter(u => u.approved).length}</div>
            <div className="text-xs text-emerald-700 font-medium mt-1">Approved Users</div>
          </div>
          <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-5 rounded-lg shadow border border-amber-200">
            <div className="text-2xl font-bold text-amber-900">{users.filter(u => !u.approved).length}</div>
            <div className="text-xs text-amber-700 font-medium mt-1">Pending Approval</div>
          </div>
          <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-5 rounded-lg shadow border border-teal-200">
            <div className="text-2xl font-bold text-teal-900">{users.filter(u => u.gender === 'bride').length}</div>
            <div className="text-xs text-teal-700 font-medium mt-1">Brides</div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-5 rounded-lg shadow border border-blue-200">
            <div className="text-2xl font-bold text-blue-900">{users.filter(u => u.gender === 'groom').length}</div>
            <div className="text-xs text-blue-700 font-medium mt-1">Grooms</div>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-5 rounded-lg shadow border border-emerald-200">
            <div className="text-2xl font-bold text-emerald-900">{users.length}</div>
            <div className="text-xs text-emerald-700 font-medium mt-1">Total Users</div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white shadow-xl rounded-lg overflow-hidden border-2 border-emerald-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-emerald-800 to-emerald-900">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-sm text-white">Full Name</th>
                  <th className="px-4 py-3 text-left font-semibold text-sm text-white">Email</th>
                  <th className="px-4 py-3 text-left font-semibold text-sm text-white">Gender</th>
                  <th className="px-4 py-3 text-left font-semibold text-sm text-white">Status</th>
                  <th className="px-4 py-3 text-left font-semibold text-sm text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-emerald-100 hover:bg-emerald-50/50 transition-all duration-200">
                    <td className="px-4 py-3">
                      <button
                        onClick={() => openUserDetails(user)}
                        className="font-semibold text-sm text-emerald-900 hover:text-emerald-700 hover:underline cursor-pointer text-left transition-colors"
                      >
                        {user.firstName || 'User'} {user.lastName || ''}
                        <p className='italic font-light text-sm'>Click here to see details.</p>
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-emerald-800 font-mono bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
                        {user.email}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded text-xs font-semibold shadow-sm ${
                        user.gender === 'groom'
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white'
                          : 'bg-gradient-to-r from-pink-600 to-rose-700 text-white'
                      }`}>
                        {user.gender?.toUpperCase() || 'N/A'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded text-xs font-semibold shadow-sm ${
                        user.approved 
                          ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white'
                          : 'bg-gradient-to-r from-amber-500 to-amber-600 text-white'
                      }`}>
                        {user.approved ? 'Approved' : 'Pending'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleApproval(user.id, user.approved)}
                        className={`px-4 py-2 rounded text-xs font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-white ${
                          user.approved
                            ? 'bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800'
                            : 'bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900'
                        }`}
                      >
                        {user.approved ? 'Decline' : 'Approve'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {users.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-lg flex items-center justify-center mx-auto mb-6 border-2 border-emerald-300">
              <svg className="w-10 h-10 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-emerald-900 mb-3">No Users Yet</h3>
            <p className="text-sm text-emerald-700 mb-6 max-w-md mx-auto">
              No user registrations found. Share your registration link to get started.
            </p>
          </div>
        )}
      </div>

      {/* USER DETAILS MODAL */}
      {showModal && selectedUser && (
        <div className="fixed inset-0 backdrop-blur-md bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-6 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">
                  {selectedUser.firstName} {selectedUser.lastName}
                </h2>
                <p className="text-emerald-100 text-sm mt-1">Complete Profile Details</p>
              </div>
              <button
                onClick={closeModal}
                className="text-white hover:text-emerald-200 transition-colors"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {/* Profile Pictures Section */}
              {(selectedUser.profilePicture1 || selectedUser.profilePicture2 || selectedUser.profilePicture3 || selectedUser.profilePicture4) && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-emerald-900 mb-3 border-b-2 border-emerald-200 pb-2">
                    Profile Pictures
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((num) => (
                      selectedUser[`profilePicture${num}`] && (
                        <div key={num} className="relative">
                          <img
                            src={selectedUser[`profilePicture${num}`]}
                            alt={`Profile ${num}`}
                            className="w-full h-40 object-cover rounded-lg border-2 border-emerald-200 shadow-md"
                          />
                          <span className="absolute top-2 left-2 bg-emerald-900 text-white text-xs px-2 py-1 rounded">
                            Photo {num}
                          </span>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              )}

              {/* Basic Information */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-emerald-900 mb-3 border-b-2 border-emerald-200 pb-2">
                  Basic Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <DetailItem label="Email" value={selectedUser.email} />
                  <DetailItem label="Phone Number" value={selectedUser.phoneNumber} />
                  <DetailItem label="Gender" value={selectedUser.gender} />
                  <DetailItem label="Date of Birth" value={selectedUser.dateOfBirth} />
                  <DetailItem label="Age" value={selectedUser.age} />
                  <DetailItem label="Height" value={selectedUser.height} />
                  <DetailItem label="Weight" value={selectedUser.weight} />
                  <DetailItem label="Marital Status" value={selectedUser.maritalStatus} />
                  <DetailItem label="Aadhar Card" value={selectedUser.aadharCard ? `XXXX-XXXX-${selectedUser.aadharCard.slice(-4)}` : 'N/A'} />
                </div>
              </div>

              {/* Religious & Cultural Details */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-emerald-900 mb-3 border-b-2 border-emerald-200 pb-2">
                  Religious & Cultural Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <DetailItem label="Religion" value={selectedUser.religion} />
                  <DetailItem label="Caste" value={selectedUser.caste} />
                  <DetailItem label="Mother Tongue" value={selectedUser.motherTongue} />
                </div>
              </div>

              {/* Location Details */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-emerald-900 mb-3 border-b-2 border-emerald-200 pb-2">
                  Location Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <DetailItem label="Country" value={selectedUser.country} />
                  <DetailItem label="State" value={selectedUser.state} />
                  <DetailItem label="City" value={selectedUser.city} />
                  <DetailItem label="Residency Status" value={selectedUser.residencyStatus} />
                </div>
                {selectedUser.address && (
                  <div className="mt-4">
                    <DetailItem label="Address" value={selectedUser.address} fullWidth />
                  </div>
                )}
              </div>

              {/* Education & Career */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-emerald-900 mb-3 border-b-2 border-emerald-200 pb-2">
                  Education & Career
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <DetailItem label="Education" value={selectedUser.education} />
                  <DetailItem label="Education Details" value={selectedUser.educationDetails} />
                  <DetailItem label="Occupation" value={selectedUser.occupation} />
                  <DetailItem label="Employed In" value={selectedUser.employedIn} />
                  <DetailItem label="Annual Income" value={selectedUser.annualIncome} />
                </div>
              </div>

              {/* Family Details */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-emerald-900 mb-3 border-b-2 border-emerald-200 pb-2">
                  Family Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <DetailItem label="Father's Occupation" value={selectedUser.fatherOccupation} />
                  <DetailItem label="Mother's Occupation" value={selectedUser.motherOccupation} />
                  <DetailItem label="Siblings" value={selectedUser.siblings} />
                  <DetailItem label="Family Type" value={selectedUser.familyType} />
                  <DetailItem label="Family Values" value={selectedUser.familyValues} />
                </div>
              </div>

              {/* Lifestyle */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-emerald-900 mb-3 border-b-2 border-emerald-200 pb-2">
                  Lifestyle
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <DetailItem label="Diet" value={selectedUser.diet} />
                  <DetailItem label="Smoking" value={selectedUser.smoking} />
                  <DetailItem label="Drinking" value={selectedUser.drinking} />
                </div>
              </div>

              {/* About Me */}
              {selectedUser.aboutMe && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-emerald-900 mb-3 border-b-2 border-emerald-200 pb-2">
                    About Me
                  </h3>
                  <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg border border-gray-200">
                    {selectedUser.aboutMe}
                  </p>
                </div>
              )}

              {/* System Info */}
              <div className="mb-4">
                <h3 className="text-lg font-bold text-emerald-900 mb-3 border-b-2 border-emerald-200 pb-2">
                  System Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <DetailItem label="User ID" value={selectedUser.id} />
                  <DetailItem label="Role" value={selectedUser.role} />
                  <DetailItem 
                    label="Approval Status" 
                    value={
                      <span className={`px-3 py-1 rounded text-xs font-semibold ${
                        selectedUser.approved 
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {selectedUser.approved ? 'Approved' : 'Pending'}
                      </span>
                    } 
                  />
                  <DetailItem label="Registration Date" value={selectedUser.created_at ? new Date(selectedUser.created_at).toLocaleDateString() : 'N/A'} />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-gray-50 p-6 border-t-2 border-emerald-200 flex justify-end gap-3">
              <button
                onClick={closeModal}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2.5 rounded-lg font-semibold text-sm transition-all"
              >
                Close
              </button>
              <button
                onClick={() => {
                  toggleApproval(selectedUser.id, selectedUser.approved);
                  closeModal();
                }}
                className={`px-6 py-2.5 rounded-lg font-semibold text-sm text-white transition-all ${
                  selectedUser.approved
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-emerald-700 hover:bg-emerald-800'
                }`}
              >
                {selectedUser.approved ? 'Decline User' : 'Approve User'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper component to display individual detail items
function DetailItem({ label, value, fullWidth = false }) {
  const colSpan = fullWidth ? 'md:col-span-2' : '';
  
  return (
    <div className={colSpan}>
      <div className="text-xs font-semibold text-emerald-700 mb-1">{label}</div>
      <div className="text-sm text-gray-800 bg-gray-50 px-3 py-2 rounded border border-gray-200">
        {value || 'Not provided'}
      </div>
    </div>
  );
}