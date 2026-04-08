import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getUser } from '../utils/auth';

const Home = () => {
  const user = getUser();

  const cards = [
    {
      icon: '👤',
      title: 'Your Profile',
      description: 'View and manage your personal details, account information, and preferences.',
      link: '/profile',
      label: 'Go to Profile',
    },
    {
      icon: '🔐',
      title: 'Secure Session',
      description: 'Your session is stored securely in localStorage. Log out anytime to end your session.',
      link: null,
      label: null,
    },
    {
      icon: '⚡',
      title: 'Fast & Lightweight',
      description: 'Built with React and Spring Boot — a clean, production-ready authentication stack.',
      link: null,
      label: null,
    },
  ];

  return (
    <>
      <Navbar />
      <main className="page">
        <div className="home-hero fade-up">
          <div className="welcome-label">Logged In</div>
          <h1>Hello, {user?.username} 👋</h1>
          <p>You're successfully authenticated. Explore your dashboard below.</p>
        </div>

        <div className="home-cards">
          {cards.map((card, i) => (
            <div key={i} className={`home-card fade-up fade-up-delay-${i + 1}`}>
              <div className="home-card-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              {card.link && (
                <Link
                  to={card.link}
                  className="btn btn-secondary"
                  style={{ marginTop: '1.25rem', display: 'inline-flex', width: 'auto' }}
                >
                  {card.label} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default Home;
