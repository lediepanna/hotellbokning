import React from 'react';

function Header({ setCurrentPage, currentPage }) {
  return (
    <header>
      <div className="header-content">
        <div className="logo" onClick={() => setCurrentPage('home')}>
          Grand Hotel
        </div>
        <nav>
          <ul>
            <li 
              className={currentPage === 'home' ? 'active' : ''}
              onClick={() => setCurrentPage('home')}
            >
              Hem
            </li>
            <li 
              className={currentPage === 'booking' ? 'active' : ''}
              onClick={() => setCurrentPage('booking')}
            >
              Boka rum
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;