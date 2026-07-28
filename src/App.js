import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Card from './components/Card';
import './App.css';
import img1 from './assets/img1.png';
import img2 from './assets/img2.png';
import img3 from './assets/img3.png';
import img4 from './assets/img4.png';
import img5 from './assets/img5.png';
import img6 from './assets/img6.png';
import img7 from './assets/img7.png';
import img8 from './assets/img8.png';
import img9 from './assets/img9.png';
import img10 from './assets/img10.png';

function App() {
  const focusPlaylists = [
    { title: 'Peaceful Piano', description: 'Peaceful piano to help you slow down...', image: img1 },
    { title: 'Deep Focus', description: 'Keep calm and focus with ambient...', image: img2 },
    { title: 'Instrumental Study', description: 'Focus with soft study music in the...', image: img3 },
    { title: 'Focus Flow', description: 'Uptempo instrumental hip hop beats.', image: img4 },
    { title: 'Beats to think to', description: 'Focus with deep techno and tech...', image: img5 },
  ];

  const spotifyPlaylists = [
    { title: "Today's Top Hits", description: 'Jung Kook is on top of the Hottest...', image: img6 },
    { title: 'RapCaviar', description: 'New music from Drake, Travis Scott...', image: img7 },
    { title: 'All Out 2010s', description: 'The biggest songs of the 2010s.', image: img8 },
    { title: 'Rock Classics', description: 'Rock legends & epic songs that...', image: img9 },
    { title: 'Chill Hits', description: 'Kick back to the best new and recent...', image: img10 },
  ];

  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        
        <div className="main-content">
          <Header />

          <Routes>
            <Route path="/" element={
              <>
                <section style={{ marginBottom: '50px' }}>
                  <div className="section-title-row">
                    <h2>Focus</h2>
                    <a href="#show-all" className="show-all">Show all</a>
                  </div>
                  <div className="cards-grid">
                    {focusPlaylists.map((item, index) => (
                      <Card key={index} {...item} />
                    ))}
                  </div>
                </section>

                <section>
                  <div className="section-title-row">
                    <h2>Spotify Playlists</h2>
                    <a href="#show-all" className="show-all">Show all</a>
                  </div>
                  <div className="cards-grid">
                    {spotifyPlaylists.map((item, index) => (
                      <Card key={index} {...item} />
                    ))}
                  </div>
                </section>
              </>
            } />

            <Route path="/search" element={
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', color: '#fff' }}>
                <h1>Search</h1>
              </div>
            } />

            <Route path="/library" element={
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', color: '#fff' }}>
                <h1>Your Library</h1>
              </div>
            } />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;