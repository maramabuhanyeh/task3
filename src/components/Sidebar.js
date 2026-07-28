import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GoHome, GoHomeFill } from 'react-icons/go';
import { FiSearch } from 'react-icons/fi';
import { BiLibrary } from 'react-icons/bi';
import { IoAdd } from 'react-icons/io5';
import { FaHeart } from 'react-icons/fa';
import { BsSpotify } from 'react-icons/bs';

function Sidebar() {
  const location = useLocation();
  
  const tabs = [
    { name: 'Home', path: '/', label: 'Home', icon: location.pathname === '/' ? <GoHomeFill size={24} /> : <GoHome size={24} /> },
    { name: 'Search', path: '/search', label: 'Search', icon: <FiSearch size={24} /> },
    { name: 'Your Library', path: '/library', label: 'Your Library', icon: <BiLibrary size={24} /> },
  ];

  const playlists = [
    { name: 'Create Playlist', icon: <IoAdd size={18} /> },
    { name: 'Liked Songs', icon: <FaHeart size={14} /> },
  ];

  return (
    <div className="sidebar">
      <div>
        <div className="logo" style={{ marginBottom: '20px' }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BsSpotify size={32} color="#fff" />
            <h1 style={{ color: '#fff', fontSize: '1.6rem', cursor: 'pointer', fontWeight: 'bold' }}>Spotify</h1>
          </Link>
        </div>

        <ul className="sidebar-nav">
          {tabs.map((tab) => (
            <li key={tab.name}>
              <Link 
                to={tab.path} 
                className={location.pathname === tab.path ? 'active' : ''}
                style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '15px', width: '100%' }}
              >
                <span>{tab.icon}</span> {tab.label}
              </Link>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: '30px' }}>
          {playlists.map((playlist) => (
            <li key={playlist.name} className="sidebar-item-light" style={{ listStyle: 'none', padding: '10px 0', color: '#b3b3b3', display: 'flex', alignItems: 'center', gap: '15px', cursor: 'pointer' }}>
              <span style={{ backgroundColor: playlist.name === 'Liked Songs' ? '#b3b3b3' : '#fff', color: '#000', padding: '4px', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {playlist.icon}
              </span> 
              {playlist.name}
            </li>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <a href="#link">Legal</a>
        <a href="#link">Privacy Center</a>
        <a href="#link">Privacy Policy</a>
        <a href="#link">Cookies</a>
        <a href="#link">About Ads</a>
        <button className="lang-btn">🌐 English</button>
      </div>
    </div>
  );
}

export default Sidebar;