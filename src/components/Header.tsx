import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {useAuth} from '../context/AuthContext'
import './Header.css';

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { user, isAuthenticated, signOut } = useAuth();
    const [dropdownOpen, setDropdownOpen] = useState(false);

    return (
        <div className="header">
            <div className="left-side">
                <Link to="/" className="logo-container">
                    <div className="logo">
                        <svg preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"
                            width="2rem" viewBox="20 25 160 149.678" aria-hidden="true">
                            <title>Echoes of the Week Logo</title>
                            <g>
                                <path fill="#7373f4" clipRule="evenodd" fillRule="evenodd"
                                    d="M69.032 25a7.742 7.742 0 0 1 7.742 7.742v134.194a7.742 7.742 0 1 1-15.484 0V32.742A7.742 7.742 0 0 1 69.032 25zm20.645 12.903a7.742 7.742 0 0 1 7.742 7.742v108.387a7.742 7.742 0 1 1-15.484 0V45.645a7.742 7.742 0 0 1 7.742-7.742zm-41.29 10.323a7.742 7.742 0 0 1 7.742 7.742v87.742a7.742 7.742 0 1 1-15.484 0V55.968a7.742 7.742 0 0 1 7.742-7.742zm103.226 10.322a7.742 7.742 0 0 1 7.742 7.742v67.097a7.742 7.742 0 1 1-15.484 0V66.29a7.742 7.742 0 0 1 7.742-7.742zm-41.29 0a7.742 7.742 0 0 1 7.742 7.742v67.097a7.742 7.742 0 1 1-15.484 0V66.29a7.742 7.742 0 0 1 7.742-7.742zm20.645 12.904a7.742 7.742 0 0 1 7.742 7.742v41.29a7.742 7.742 0 1 1-15.484 0v-41.29a7.742 7.742 0 0 1 7.742-7.742zM27.742 79.194a7.742 7.742 0 0 1 7.742 7.742v23.226A7.742 7.742 0 1 1 20 110.161V86.935a7.742 7.742 0 0 1 7.742-7.741z" />
                                <path fill="#fca2c0" clipRule="evenodd" fillRule="evenodd"
                                    d="M172.258 81.774A7.742 7.742 0 0 1 180 89.516v20.645a7.742 7.742 0 1 1-15.484 0V89.516a7.742 7.742 0 0 1 7.742-7.742z" />
                                <path opacity=".9" fill="#fca2c0" clipRule="evenodd" fillRule="evenodd"
                                    d="M151.613 58.548a7.742 7.742 0 0 1 7.742 7.742v67.097a7.742 7.742 0 1 1-15.484 0V66.29a7.742 7.742 0 0 1 7.742-7.742z" />
                                <path opacity=".75" fill="#fca2c0" clipRule="evenodd" fillRule="evenodd"
                                    d="M130.968 71.452a7.742 7.742 0 0 1 7.742 7.742v41.29a7.742 7.742 0 1 1-15.484 0v-41.29a7.742 7.742 0 0 1 7.742-7.742z" />
                                <path opacity=".6" fill="#fca2c0" clipRule="evenodd" fillRule="evenodd"
                                    d="M110.323 58.548a7.742 7.742 0 0 1 7.742 7.742v67.097a7.742 7.742 0 1 1-15.484 0V66.29a7.742 7.742 0 0 1 7.742-7.742z" />
                                <path opacity=".45" fill="#fca2c0" clipRule="evenodd" fillRule="evenodd"
                                    d="M89.677 37.903a7.742 7.742 0 0 1 7.742 7.742v108.387a7.742 7.742 0 1 1-15.484 0V45.645a7.742 7.742 0 0 1 7.742-7.742z" />
                                <path opacity=".3" fill="#fca2c0" clipRule="evenodd" fillRule="evenodd"
                                    d="M69.032 25a7.742 7.742 0 0 1 7.742 7.742v134.194a7.742 7.742 0 1 1-15.484 0V32.742A7.742 7.742 0 0 1 69.032 25z" />
                                <path opacity=".15" fill="#fca2c0" clipRule="evenodd" fillRule="evenodd"
                                    d="M48.387 48.226a7.742 7.742 0 0 1 7.742 7.742v87.742a7.742 7.742 0 1 1-15.484 0V55.968a7.742 7.742 0 0 1 7.742-7.742z" />
                            </g>
                        </svg>
                    </div>
                    <h1 className="CompanyName">Echoes of the Week</h1>
                </Link>
                <div className="menu" onClick={() => setMenuOpen(!menuOpen)}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>

            <div className="right-side">
                <ul className={menuOpen ? "open" : ""}>
                    <li><NavLink to="/">Home</NavLink></li>
                    <li><a href="#features">Features</a></li>
                    <li><a href="#about">About</a></li>
                    <li><NavLink to="videoConf">Video Conference</NavLink></li>
                    <li><a href="#contact">Contact</a></li>
                    <li><NavLink to="/video-conference">Video Conference</NavLink></li>
                    {isAuthenticated ? (
                        <li className="dropdown">
                            <button onClick={() => setDropdownOpen(!dropdownOpen)} className="dropdown-toggle">
                                {user?.email} &#x25BC;
                            </button>
                            {dropdownOpen && (
                                <ul className="dropdown-menu">
                                    <li><NavLink to="/profile">Profile</NavLink></li>
                                    <li><button onClick={signOut} className="signout-btn">Sign Out</button></li>
                                </ul>
                            )}
                        </li>
                    ) : (
                        <li><NavLink to="/signin">Sign In</NavLink></li>
                    )}

                </ul>
            </div>
        </div>
    );
};

export default Header;
