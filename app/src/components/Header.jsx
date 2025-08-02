import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';


function Header() {
  return (
    <header className="header">
      <nav>
        <Link className="logo" to="/">
          <img src="assets/littlelemon.png" alt="Little Lemon Logo" />
        </Link>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/reservation">Reservations</Link>
        <Link to="/orderonline">Order Online</Link>
        <Link to="/logo">Logo</Link>
      </nav>
    </header>
  );
}

export default Header;
