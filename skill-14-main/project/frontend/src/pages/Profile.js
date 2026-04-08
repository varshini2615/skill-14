import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { getUser } from '../utils/auth';
import API from '../utils/api';

const Profile = () => {
  const storedUser          = getUser();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get(`/users/${storedUser.userId}`);
        setProfile(res.data);
      } catch (err) {
        setError('Failed to load profile. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    if (storedUser?.userId) {
      fetchProfile();
    }
  }, [storedUser?.userId]);

  const getInitials = (first, last) =>
    `${first?.[0] ?? ''}${last?.[0] ?? ''}`.toUpperCase() || '?';

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-screen">
          <div className="spinner" />
          <p>Loading your profile…</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <main className="page">
          <div className="alert alert-error" style={{ maxWidth: 480 }}>⚠ {error}</div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="page">
        {/* Header */}
        <div className="profile-header fade-up">
          <div className="profile-avatar">
            {getInitials(profile.firstName, profile.lastName)}
          </div>
          <div className="profile-header-info">
            <h2>{profile.firstName} {profile.lastName}</h2>
            <p>@{profile.username} · {profile.email}</p>
          </div>
        </div>

        {/* Personal Info */}
        <div className="profile-section fade-up fade-up-delay-1">
          <h3>Personal Information</h3>
          <div className="profile-grid">
            <div className="profile-field">
              <label>First Name</label>
              <p>{profile.firstName}</p>
            </div>
            <div className="profile-field">
              <label>Last Name</label>
              <p>{profile.lastName}</p>
            </div>
            <div className="profile-field">
              <label>Username</label>
              <p>@{profile.username}</p>
            </div>
            <div className="profile-field">
              <label>Email</label>
              <p>{profile.email}</p>
            </div>
          </div>
        </div>

        {/* Account Info */}
        <div className="profile-section fade-up fade-up-delay-2">
          <h3>Account Details</h3>
          <div className="profile-grid">
            <div className="profile-field">
              <label>User ID</label>
              <p>#{profile.id}</p>
            </div>
            <div className="profile-field">
              <label>Account Status</label>
              <p style={{ color: 'var(--success)', fontWeight: 600 }}>● Active</p>
            </div>
            <div className="profile-field">
              <label>Member Since</label>
              <p>{profile.createdAt
                ? new Date(profile.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric', month: 'long', day: 'numeric'
                  })
                : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Profile;
