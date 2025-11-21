import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import Navbar from './components/Navbar.jsx';
import ToggleButton from './components/ToggleButton.jsx';
import Home from './pages/Home.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <Navbar />
    <ToggleButton />
      <Home />
      <App />
    </BrowserRouter>
);
