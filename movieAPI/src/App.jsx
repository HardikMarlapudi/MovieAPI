import React from 'react';
import {Route, Router, Routes, Link, Navigate} from 'react-router-dom';
import Home from './pages/Home.jsx';
import './styles/Home.css';
import About from './pages/About.jsx';
import Favorites from './pages/favorites.jsx';
import Contact from './pages/Contact.jsx';

function App() {
    <>
    <Router>
    <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/contact">Contact</Link>
        <Link to="*" element={<Navigate to="/home" />} />
    </nav>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" />} />
    </Routes>
    </Router>
    </>

};

export default App;
