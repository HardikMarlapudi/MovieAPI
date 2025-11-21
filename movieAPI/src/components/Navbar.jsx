import React from 'react';
import '../styles/Navbar.css';
import { NavLink } from 'react-router-dom';


function Navbar() {

    return (
        <>
            <nav>
                <div className="navBar">
                <NavLink to="/" id="homePage" className = {({isActive}) => (isActive ? 'active' : '')}>Home</NavLink>
                <NavLink to="/about" id="aboutPage" className = {({isActive}) => (isActive ? 'active' : '')}>About</NavLink>
                <NavLink to="/favorites" id="favoritesPage" className={({isActive}) => (isActive ? 'active' : '')}>Favorites</NavLink>
                <NavLink to="/contact" id="contactPage" className={({isActive}) => (isActive ? 'active' : '')}>Contact</NavLink>
                </div>
            </nav>
        </>
    )
}

export default Navbar;
