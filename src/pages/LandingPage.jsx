import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="landing-page">
        <div className="overlay"></div>
      <div className="landing-content">
        <h1>GreenLeaf Haven</h1>
        <div className="divider"></div>
        <p>Breathe life into your space with our curated collection of premium houseplants. From air-purifying wonders to decorative delights, find your perfect green companion.</p>
        <Link to="/products">
          <button className="get-started-btn">Get Started</button>
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
