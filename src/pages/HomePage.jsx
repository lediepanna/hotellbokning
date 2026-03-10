import React from 'react';
import './HomePage.css';

function HomePage() {
  return (
    <div className="home-page">
      <section className="hero">
        <h1>Välkommen till Grand Hotel</h1>
        <p>Upplev lyx och komfort i världsklass</p>
      </section>

      <section className="features">
        <h2>Våra faciliteter</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>🏊‍♂️ Pool</h3>
            <p>Uppfriskande poolområde med solterrass</p>
          </div>
          <div className="feature-card">
            <h3>🍽️ Restaurang</h3>
            <p>Gourmetrestaurang med lokala råvaror</p>
          </div>
          <div className="feature-card">
            <h3>💆 Spa</h3>
            <p>Avkopplande spa-behandlingar</p>
          </div>
          <div className="feature-card">
            <h3>🏋️ Gym</h3>
            <p>Fullt utrustat träningsrum</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;