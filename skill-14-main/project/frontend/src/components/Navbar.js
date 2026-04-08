import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { clearUser } from '../utils/auth';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearUser();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <span className="navbar-brand">Auth<span>App</span></span>
      <ul className="navbar-links">
        <li>
          <NavLink to="/home" className={({ isActive }) => isActive ? 'active' : ''}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>
            Profile
          </NavLink>
        </li>
        <li>
          <button
            onClick={handleLogout}
            className="btn btn-danger"
            style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}
          >
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
